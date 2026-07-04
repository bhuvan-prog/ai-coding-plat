from app.models.problem import Problem
from app.models.submission import Submission
from app.models.contest import Contest
from app.models.resume_analysis import ResumeAnalysis


class DashboardService:

    @staticmethod
    def get_dashboard():

        total_problems = Problem.query.count()

        total_submissions = Submission.query.count()

        total_contests = Contest.query.count()

        latest_resume = ResumeAnalysis.query.order_by(

            ResumeAnalysis.created_at.desc()

        ).first()

        ats_score = 0

        if latest_resume:

            ats_score = latest_resume.ats_score

        return {

            "success": True,

            "data": {

                "problems": total_problems,

                "submissions": total_submissions,

                "contests": total_contests,

                "ats_score": ats_score

            }

        },200