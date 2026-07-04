from flask import Blueprint
from flask import request

from app.services.execution_service import (
    ExecutionService
)

execution_bp = Blueprint(

    "execution",

    __name__,

    url_prefix="/api/execute"

)


@execution_bp.route(

    "",

    methods=["POST"]

)

def execute():

    data = request.get_json()

    return ExecutionService.execute(
        data
    )