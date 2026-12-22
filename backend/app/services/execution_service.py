import os
import requests
from werkzeug.exceptions import BadRequest, ServiceUnavailable

LANGUAGES = {"python": 71, "javascript": 63, "cpp": 54, "java": 62}


class ExecutionService:
    @staticmethod
    def execute(data):
        language = data.get("language")
        source = data.get("code")
        stdin = data.get("stdin", "")
        if not isinstance(language, str) or language not in LANGUAGES:
            raise BadRequest("Unsupported language")
        if not isinstance(source, str) or not 0 < len(source.encode()) <= 48000:
            raise BadRequest("Provide up to 48 KB of code")
        if not isinstance(stdin, str) or len(stdin.encode()) > 32000:
            raise BadRequest("Provide up to 32 KB of input")
        url = os.getenv("JUDGE0_URL")
        if not url and os.getenv("SANDBOX_SNAPSHOT"):
            from app.execution.sandbox import run
            return run(language, source, stdin), 200
        if not url:
            raise ServiceUnavailable("Code runner is not configured")
        headers = {}
        if os.getenv("JUDGE0_TOKEN"):
            headers["X-Auth-Token"] = os.environ["JUDGE0_TOKEN"]
        try:
            response = requests.post(
                url.rstrip("/") + "/submissions", params={"wait": "true"},
                headers=headers, timeout=(3, 12), json={
                    "language_id": LANGUAGES[language], "source_code": source,
                    "stdin": stdin, "enable_network": False,
                    "cpu_time_limit": 2, "wall_time_limit": 5, "max_file_size": 128
                })
            response.raise_for_status()
            result = response.json()
            status = result["status"]
            if status["id"] in (1, 2, 13):
                raise ServiceUnavailable("Runner unavailable")
            return {
                "exit_code": 0 if status["id"] == 3 else -1,
                "stdout": result.get("stdout") or "",
                "stderr": result.get("compile_output") or result.get("stderr") or (
                    "" if status["id"] == 3 else status["description"]),
                "time": float(result.get("time") or 0),
                "memory": int(result.get("memory") or 0)
            }, 200
        except (requests.RequestException, ValueError, KeyError, TypeError) as error:
            raise ServiceUnavailable("Runner unavailable") from error
