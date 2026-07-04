from flask import Blueprint
from flask import request

from app.services.interview_service import (
    InterviewService
)

interview_bp = Blueprint(

    "interview",

    __name__,

    url_prefix="/api/interview"

)


@interview_bp.route(

    "/generate",

    methods=["POST"]

)

def generate():

    data = request.get_json()

    return InterviewService.generate(

        data["company"],

        data["role"],

        data["level"]

    )
@interview_bp.route(

    "/evaluate",

    methods=["POST"]

)

def evaluate():

    data = request.get_json()

    return InterviewService.evaluate(

        data["question"],

        data["answer"]

    )