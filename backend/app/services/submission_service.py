from app.models.submission import Submission
from app.repositories.submission_repository import SubmissionRepository
from app.services.contest_service import ContestService


class SubmissionService:

    @staticmethod
    def create(data):

        submission = Submission(

            user_id=data["user_id"],

            problem_id=data["problem_id"],

            contest_id=data.get("contest_id"),

            language=data["language"],

            source_code=data["source_code"],

            verdict=data.get("verdict", "Pending"),

            execution_time=data.get("execution_time", 0),

            memory_used=data.get("memory_used", 0),

            output=data.get("output", "")

        )

        SubmissionRepository.create(submission)

        # Update contest leaderboard if this is a contest submission
        contest_id = data.get("contest_id")

        if contest_id is not None:

            if submission.verdict == "Accepted":

                ContestService.update_score(

                    contest_id=contest_id,

                    user_id=submission.user_id,

                    points=100,

                    penalty=5

                )

        return {

            "success": True,

            "message": "Submission saved successfully",

            "submission_id": submission.id

        }, 201

    @staticmethod
    def get_all():

        submissions = SubmissionRepository.get_all()

        return {

            "success": True,

            "submissions": [

                {

                    "id": s.id,

                    "user_id": s.user_id,

                    "problem_id": s.problem_id,

                    "contest_id": s.contest_id,

                    "language": s.language,

                    "verdict": s.verdict,

                    "execution_time": s.execution_time,

                    "memory_used": s.memory_used,

                    "output": s.output

                }

                for s in submissions

            ]

        }, 200
    @staticmethod
    def get_user_submissions(user_id):

        submissions = SubmissionRepository.get_by_user(user_id)

        return [

        {

            "id": s.id,

            "problem_id": s.problem_id,

            "language": s.language,

            "verdict": s.verdict,

            "execution_time": s.execution_time,

            "memory_used": s.memory_used,

            "created_at": s.created_at

        }

        for s in submissions

    ], 200