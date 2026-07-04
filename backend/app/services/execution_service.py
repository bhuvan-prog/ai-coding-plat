from app.execution.executor_factory import (
    ExecutorFactory
)


class ExecutionService:

    @staticmethod
    def execute(data):

        executor = ExecutorFactory.get(

            data["language"]

        )

        return executor.execute(

            data["code"],

            data.get(

                "stdin",

                ""

            )

        ), 200