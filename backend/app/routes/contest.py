from flask import g
from flask import Blueprint
from flask import request

from app.services.contest_service import ContestService

contest_bp = Blueprint(

    "contest",

    __name__,

    url_prefix="/api/contest"

)


@contest_bp.route(
    "",
    methods=["POST"]
)
def create():

    return ContestService.create(
        {**request.get_json(), "created_by": g.uid}
    )


@contest_bp.route(
    "",
    methods=["GET"]
)
def get_all():

    return ContestService.get_all()


@contest_bp.route(
    "/<int:contest_id>",
    methods=["GET"]
)
def get(contest_id):

    return ContestService.get(
        contest_id
    )


@contest_bp.route(
    "/<int:contest_id>",
    methods=["PUT"]
)
def update(contest_id):

    return ContestService.update(

        contest_id,

        request.get_json()

    )


@contest_bp.route(
    "/<int:contest_id>",
    methods=["DELETE"]
)
def delete(contest_id):

    return ContestService.delete(
        contest_id
    )
@contest_bp.route(
    "/<int:contest_id>/register",
    methods=["POST"]
)
def register(contest_id):

    data = request.get_json()

    return ContestService.register(

        contest_id,

        g.uid

    )


@contest_bp.route(
    "/<int:contest_id>/register",
    methods=["DELETE"]
)
def unregister(contest_id):

    data = request.get_json()

    return ContestService.unregister(

        contest_id,

        g.uid

    )


@contest_bp.route(
    "/<int:contest_id>/participants",
    methods=["GET"]
)
def participants(contest_id):

    return ContestService.participants(
        contest_id
    )
@contest_bp.route(
    "/<int:contest_id>/problems",
    methods=["POST"]
)
def add_problem(contest_id):

    data = request.get_json()

    return ContestService.add_problem(

        contest_id,

        data["problem_id"],

        data.get("points",100)

    )
@contest_bp.route(
    "/<int:contest_id>/problems/<int:problem_id>",
    methods=["DELETE"]
)
def remove_problem(

    contest_id,

    problem_id

):

    return ContestService.remove_problem(

        contest_id,

        problem_id

    )
@contest_bp.route(
    "/<int:contest_id>/problems",
    methods=["GET"]
)
def problems(contest_id):

    return ContestService.problems(
        contest_id
    )
@contest_bp.route(

    "/<int:contest_id>/leaderboard",

    methods=["GET"]

)

def leaderboard(contest_id):

    return ContestService.leaderboard(

        contest_id

    )