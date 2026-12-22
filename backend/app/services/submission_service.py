from flask import g, abort
from app.extensions import db
from app.models import Submission, Problem, Contest, ContestProblem, ContestRegistration
from app.repositories.submission_repository import SubmissionRepository
from app.services.contest_service import phase
from app.services.execution_service import ExecutionService


class SubmissionService:
    @staticmethod
    def create(data):
        if type(data.get("problem_id")) is not int:
            abort(400, "A problem ID is required")
        problem = db.get_or_404(Problem, data.get("problem_id"))
        cases = problem.test_cases
        if not cases or len(cases) > 10:
            abort(409, "This problem needs 1–10 test cases")
        cid = data.get("contest_id")
        if cid is not None:
            contest = db.get_or_404(Contest, cid)
            link = ContestProblem.query.filter_by(contest_id=cid, problem_id=problem.id).first()
            if not link or phase(contest) != "Active":
                abort(409, "Contest problem unavailable")
            if not ContestRegistration.query.filter_by(contest_id=cid, user_id=g.uid).first():
                abort(403, "Register for this contest first")

        results = []
        elapsed = memory = 0
        for case in cases:
            stdin = str(case.get("input", ""))
            expected = str(case.get("expected_output", case.get("output", ""))).strip()
            run, _ = ExecutionService.execute(dict(
                language=data.get("language"), code=data.get("source_code"), stdin=stdin))
            got = run["stdout"].strip()
            elapsed += run["time"]
            memory = max(memory, run["memory"])
            results.append(dict(input=stdin, expected=expected, got=(run["stderr"] or got)[:4000],
                                passed=run["exit_code"] == 0 and got == expected))
        accepted = all(row["passed"] for row in results)
        if accepted and cid is not None:
            registration = ContestRegistration.query.filter_by(
                contest_id=cid, user_id=g.uid).with_for_update().first_or_404()
            prior = Submission.query.filter_by(contest_id=cid, problem_id=problem.id,
                user_id=g.uid, verdict="Accepted").with_for_update().first()
            if not prior:
                registration.score += link.points
                registration.solved += 1
        submission = Submission(
            user_id=g.uid, problem_id=problem.id, contest_id=cid,
            language=data["language"], source_code=data["source_code"],
            verdict="Accepted" if accepted else "Wrong Answer",
            execution_time=elapsed, memory_used=memory, output=results[-1]["got"])
        db.session.add(submission)
        db.session.commit()
        return dict(success=True, submission_id=submission.id,
                    verdict=submission.verdict, results=results), 201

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