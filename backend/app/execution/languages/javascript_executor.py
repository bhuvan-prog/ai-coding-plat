import os
import shutil
import subprocess
import tempfile

from app.execution.base_executor import BaseExecutor


class JavaScriptExecutor(BaseExecutor):

    def execute(self, code, stdin=""):

        workspace = tempfile.mkdtemp()
        filename = os.path.join(workspace, "main.js")

        with open(filename, "w", encoding="utf-8") as f:
            f.write(code)

        try:
            command = [
                "docker", "run", "--rm",
                "--network", "none",
                "--memory", "128m",
                "--cpus", "1",
                "-v", f"{workspace}:/app",
                "-w", "/app",
                "node:20-slim",
                "node", "main.js"
            ]

            result = subprocess.run(
                command,
                input=stdin,
                text=True,
                capture_output=True,
                timeout=5
            )

            return {
                "stdout": result.stdout,
                "stderr": result.stderr,
                "exit_code": result.returncode
            }

        except subprocess.TimeoutExpired:
            return {"stdout": "", "stderr": "Time Limit Exceeded", "exit_code": -1}

        finally:
            shutil.rmtree(workspace, ignore_errors=True)
