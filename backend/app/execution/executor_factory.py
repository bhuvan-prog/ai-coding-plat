from app.execution.languages.python_executor import (
    PythonExecutor
)

from app.execution.languages.java_executor import (
    JavaExecutor
)

from app.execution.languages.cpp_executor import (
    CppExecutor
)

from app.execution.languages.javascript_executor import (
    JavaScriptExecutor
)


class ExecutorFactory:

    executors = {

        "python": PythonExecutor(),

        "java": JavaExecutor(),

        "cpp": CppExecutor(),

        "javascript": JavaScriptExecutor()

    }

    @staticmethod
    def get(language):

        executor = ExecutorFactory.executors.get(
            language.lower()
        )

        if not executor:

            raise Exception(
                "Language Not Supported"
            )

        return executor