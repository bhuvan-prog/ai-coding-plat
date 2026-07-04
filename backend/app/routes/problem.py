from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from app.services.problem_service import ProblemService

problem_bp = Blueprint(
    "problem",
    __name__,
    url_prefix="/api/problems"
)


@problem_bp.route("", methods=["POST"])
@jwt_required()
def create_problem():

    data = request.get_json()

    return ProblemService.create(data)


@problem_bp.route("", methods=["GET"])
def get_all():

    return ProblemService.get_all()


@problem_bp.route("/<int:problem_id>", methods=["GET"])
def get_problem(problem_id):

    return ProblemService.get_by_id(problem_id)


@problem_bp.route("/<int:problem_id>", methods=["PUT"])
@jwt_required()
def update_problem(problem_id):

    data = request.get_json()

    return ProblemService.update(problem_id, data)


@problem_bp.route("/<int:problem_id>", methods=["DELETE"])
@jwt_required()
def delete_problem(problem_id):

    return ProblemService.delete(problem_id)