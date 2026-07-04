from app.extensions import db

from app.models.submission import Submission


class SubmissionRepository:

    @staticmethod
    def create(submission):

        db.session.add(submission)

        db.session.commit()

        return submission

    @staticmethod
    def update():

        db.session.commit()

    @staticmethod
    def delete(submission):

        db.session.delete(submission)

        db.session.commit()

    @staticmethod
    def get_by_id(submission_id):

        return Submission.query.get(
            submission_id
        )

    @staticmethod
    def get_all():

        return Submission.query.order_by(

            Submission.created_at.desc()

        ).all()

    @staticmethod
    def get_by_user(user_id):

        return Submission.query.filter_by(

            user_id=user_id

        ).order_by(

            Submission.created_at.desc()

        ).all()

    @staticmethod
    def get_by_problem(problem_id):

        return Submission.query.filter_by(

            problem_id=problem_id

        ).order_by(

            Submission.created_at.desc()

        ).all()

    @staticmethod
    def get_by_contest(contest_id):

        return Submission.query.filter_by(

            contest_id=contest_id

        ).order_by(

            Submission.created_at.desc()

        ).all()

    @staticmethod
    def get_by_user_and_contest(user_id, contest_id):

        return Submission.query.filter_by(

            user_id=user_id,

            contest_id=contest_id

        ).order_by(

            Submission.created_at.desc()

        ).all()