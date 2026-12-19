from datetime import datetime as utc_clock


def phase(contest):
    now = utc_clock.utcnow()
    return "Upcoming" if now < contest.start_time else "Ended" if now >= contest.end_time else "Active"


from datetime import datetime

from app.models.contest import Contest
from app.repositories.contest_repository import ContestRepository
from app.models.contest_registration import ContestRegistration
from app.models.contest_problem import ContestProblem
from app.models.problem import Problem


class ContestService:

    @staticmethod
    def create(data):

        contest = Contest(

            title=data["title"],

            description=data.get("description"),

            start_time=datetime.fromisoformat(
                data["start_time"]
            ),

            end_time=datetime.fromisoformat(
                data["end_time"]
            ),

            duration=data["duration"],

            difficulty=data["difficulty"],

            created_by=data["created_by"]

        )

        ContestRepository.create(contest)

        return {

            "success": True,

            "message": "Contest created successfully",

            "contest_id": contest.id

        }, 201

    @staticmethod
    def get_all():

        contests = ContestRepository.get_all()

        return {

            "success": True,

            "contests": [

                {

                    "id": contest.id,

                    "title": contest.title,

                    "description": contest.description,

                    "difficulty": contest.difficulty,

                    "status": phase(contest),

                    "start_time": contest.start_time,

                    "end_time": contest.end_time

                }

                for contest in contests

            ]

        }, 200

    @staticmethod
    def get(contest_id):

        contest = ContestRepository.get_by_id(
            contest_id
        )

        if contest is None:

            return {

                "success": False,

                "message": "Contest not found"

            }, 404

        return {

            "success": True,

            "contest": {

                "id": contest.id,

                "title": contest.title,

                "description": contest.description,

                "difficulty": contest.difficulty,

                "duration": contest.duration,

                "status": phase(contest),

                "start_time": contest.start_time,

                "end_time": contest.end_time

            }

        }, 200

    @staticmethod
    def update(contest_id, data):

        contest = ContestRepository.get_by_id(
            contest_id
        )

        if contest is None:

            return {

                "success": False,

                "message": "Contest not found"

            }, 404

        contest.title = data.get(
            "title",
            contest.title
        )

        contest.description = data.get(
            "description",
            contest.description
        )

        contest.difficulty = data.get(
            "difficulty",
            contest.difficulty
        )

        ContestRepository.update()

        return {

            "success": True,

            "message": "Contest updated successfully"

        }, 200

    @staticmethod
    def delete(contest_id):

        contest = ContestRepository.get_by_id(
            contest_id
        )

        if contest is None:

            return {

                "success": False,

                "message": "Contest not found"

            }, 404

        ContestRepository.delete(contest)

        return {

            "success": True,

            "message": "Contest deleted successfully"

        }, 200
    @staticmethod
    def register(contest_id, user_id):

        contest = ContestRepository.get_by_id(contest_id)

        if contest is None:

            return {
            "success": False,
            "message": "Contest not found"
        }, 404

        if phase(contest) == "Ended":
            return {"message": "Contest ended"}, 409

        existing = ContestRepository.get_registration(
        contest_id,
        user_id
    )

        if existing:

            return {
            "success": False,
            "message": "Already registered"
        }, 400

        registration = ContestRegistration(

            contest_id=contest_id,

            user_id=user_id

    )

        ContestRepository.register(
        registration
    )

        return {

        "success": True,

        "message": "Successfully registered"

    }, 201


    @staticmethod
    def unregister(contest_id, user_id):

        registration = ContestRepository.get_registration(
        contest_id,
        user_id
    )

        if registration is None:

             return {
            "success": False,
            "message": "Registration not found"
        }, 404

        ContestRepository.delete_registration(
        registration
    )

        return {

        "success": True,

        "message": "Registration cancelled"

    }, 200


    @staticmethod
    def participants(contest_id):

        participants = ContestRepository.get_participants(
        contest_id
    )

        return {

        "success": True,

        "count": len(participants),

        "participants": [

            {
                "user_id": p.user_id,
                "score": p.score,
                "solved": p.solved,
                "penalty": p.penalty,
                "rank": p.rank
            }

            for p in participants

        ]

    }, 200

    @staticmethod
    def add_problem(contest_id, problem_id, points):

        contest = ContestRepository.get_by_id(
        contest_id
    )

        if contest is None:

            return {

            "success": False,

            "message": "Contest not found"

        },404

        problem = Problem.query.get(
        problem_id
    )

        if problem is None:

            return {

            "success": False,

            "message": "Problem not found"

        },404

        existing = ContestRepository.get_problem(

        contest_id,

        problem_id

    )

        if existing:

            return {

            "success": False,

            "message": "Problem already added"

        },400

        contest_problem = ContestProblem(

        contest_id=contest_id,

        problem_id=problem_id,

        points=points

    )

        ContestRepository.add_problem(
        contest_problem
    )

        return {

        "success": True,

        "message": "Problem added successfully"

    },201
    @staticmethod
    def remove_problem(contest_id, problem_id):

        contest_problem = ContestRepository.get_problem(

        contest_id,

        problem_id

    )

        if contest_problem is None:

            return {

            "success": False,

            "message": "Problem not found"

        },404

        ContestRepository.remove_problem(
        contest_problem
    )

        return {

        "success": True,

        "message": "Problem removed"

    },200
    @staticmethod
    def problems(contest_id):

        problems = ContestRepository.get_problems(
        contest_id
    )

        return {

        "success": True,

        "problems":[

            {

                "problem_id": p.problem_id,

                "points": p.points

            }

            for p in problems

        ]

    },200
    @staticmethod
    def update_score(

    contest_id,

    user_id,

    points,

    penalty

):

        registration = ContestRepository.get_registration(

        contest_id,

        user_id

    )

        if registration is None:

            return

        registration.score += points

        registration.solved += 1

        registration.penalty += penalty

        ContestRepository.update()

        from app.services.leaderboard_service import (

        LeaderboardService

    )

        LeaderboardService.update(

        contest_id
    )
        
    @staticmethod
    def leaderboard(contest_id):

        participants = ContestRepository.get_participants(

        contest_id

    )

        participants.sort(

            key=lambda x: (

            -x.score,

            x.penalty

        )

    )

        leaderboard = []

        rank = 1

        for participant in participants:

            leaderboard.append(

            {

                "rank": rank,

                "user_id": participant.user_id,

                "score": participant.score,

                "solved": participant.solved,

                "penalty": participant.penalty

            }

        )

            rank += 1

        return {

        "success": True,

        "leaderboard": leaderboard

    },200