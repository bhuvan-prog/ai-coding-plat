from app.execution.base_executor import (
    BaseExecutor
)


class JavaExecutor(BaseExecutor):

    def execute(self, code, stdin=""):

        return {

            "stdout": "",

            "stderr": "",

            "exit_code": 0

        }