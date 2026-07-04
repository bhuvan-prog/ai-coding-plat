import os
import uuid
import shutil
import tempfile
import subprocess

from app.execution.base_executor import BaseExecutor


class PythonExecutor(BaseExecutor):

    def execute(self, code, stdin=""):

        workspace = tempfile.mkdtemp()

        filename = os.path.join(
            workspace,
            "main.py"
        )

        with open(
            filename,
            "w",
            encoding="utf-8"
        ) as f:

            f.write(code)

        try:

            command = [

                "docker",

                "run",

                "--rm",

                "--network",

                "none",

                "--memory",

                "128m",

                "--cpus",

                "1",

                "-v",

                f"{workspace}:/app",

                "-w",

                "/app",

                "python:3.12-slim",

                "python",

                "main.py"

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

            return {

                "stdout": "",

                "stderr": "Time Limit Exceeded",

                "exit_code": -1

            }

        finally:

            shutil.rmtree(
                workspace,
                ignore_errors=True
            )