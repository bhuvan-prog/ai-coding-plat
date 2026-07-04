from flask import Blueprint, request

from app.services.submission_service import SubmissionService

submission_bp = Blueprint(
    "submission",
    __name__,
    url_prefix="/api/submissions"
)


@submission_bp.route("", methods=["POST"])
def create_submission():

    data = request.get_json()

    return SubmissionService.create(data)


@submission_bp.route("", methods=["GET"])
def get_submissions():

    return SubmissionService.get_all()
@submission_bp.route(

    "/user/<int:user_id>",

    methods=["GET"]

)

def get_user_submissions(user_id):

    return SubmissionService.get_user_submissions(user_id)