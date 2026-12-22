"""One network-isolated, disposable Vercel VM for each execution."""
import asyncio
import base64
import os
import time
from contextlib import AsyncExitStack
from flask import current_app
from werkzeug.exceptions import ServiceUnavailable
from vercel import sandbox
from vercel.api import session

COMMANDS = {
    "python": "python3 main.py",
    "javascript": "node main.js",
    "cpp": "g++ -std=c++17 main.cpp -o program && ./program",
    "java": "javac Main.java && java Main",
}
FILES = dict(python="main.py", javascript="main.js", cpp="main.cpp", java="Main.java")


async def execute(vm, language, code, stdin):
    encoded = base64.b64encode(code.encode()).decode()
    script = f"""set -e
ulimit -f 128
ulimit -t 6
echo {encoded} | base64 -d > {FILES[language]}
set +e
timeout -k 1 8 bash -c '{COMMANDS[language]}' >out 2>err
status=$?
head -c 32000 out
head -c 32000 err >&2
exit $status"""
    started = time.monotonic()
    result = await vm.run_command("bash", ["-c", script], input=stdin.encode(),
                                  capture_output=True, kill_after=12)
    error = result.stderr.decode(errors="replace")
    if result.returncode in (124, 137):
        error = "Time limit exceeded"
    return dict(stdout=result.stdout.decode(errors="replace"), stderr=error,
                exit_code=result.returncode, time=time.monotonic()-started, memory=0)


async def isolated(language, code, stdin):
    policy = sandbox.NetworkPolicy.deny_all()
    async with session():
        snapshot = os.getenv("SANDBOX_SNAPSHOT")
        if language in ("java", "cpp") and snapshot:
            source = sandbox.SnapshotSource(snapshot_id=snapshot)
            async with AsyncExitStack() as stack:
                try:
                    vm = await stack.enter_async_context(sandbox.create_sandbox(
                        source=source, network_policy=policy, region="iad1",
                        persistent=False, execution_time_limit=30))
                except Exception:
                    # A snapshot may expire. Only trusted OS package installation
                    # runs before outbound traffic is disabled in the fresh VM.
                    vm = await stack.enter_async_context(sandbox.create_sandbox(
                        persistent=False, execution_time_limit=100))
                    package = "g++" if language == "cpp" else "openjdk-21-jdk-headless"
                    await vm.run_command("apt-get", ["update", "-qq"], sudo=True,
                                         check=True, kill_after=30)
                    await vm.run_command("apt-get", ["install", "-y", "--no-install-recommends", package],
                                         sudo=True, check=True, kill_after=50)
                    await vm.update_network_policy(policy)
                return await execute(vm, language, code, stdin)
        async with sandbox.create_sandbox(network_policy=policy, persistent=False,
                                          execution_time_limit=30) as vm:
            return await execute(vm, language, code, stdin)


def run(language, source, stdin):
    try:
        return asyncio.run(isolated(language, source, stdin))
    except Exception as exc:
        current_app.logger.error("Sandbox unavailable: %s status %s", type(exc).__name__, getattr(exc, "status_code", None))
        raise ServiceUnavailable("Sandbox unavailable. Please retry.") from exc
