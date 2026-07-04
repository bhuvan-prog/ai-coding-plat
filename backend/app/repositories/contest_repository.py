from app.extensions import db

from app.models.contest import Contest
from app.models.contest_registration import ContestRegistration
from app.models.contest_problem import ContestProblem



class ContestRepository:

    @staticmethod
    def create(contest):

        db.session.add(contest)
        db.session.commit()

        return contest

    @staticmethod
    def get_all():

        return Contest.query.order_by(
            Contest.start_time.desc()
        ).all()

    @staticmethod
    def get_by_id(contest_id):

        return Contest.query.get(contest_id)

    @staticmethod
    def update():

        db.session.commit()

    @staticmethod
    def delete(contest):

        db.session.delete(contest)
        db.session.commit()

    # -----------------------------------
    # Contest Registration
    # -----------------------------------

    @staticmethod
    def register(registration):

        db.session.add(registration)
        db.session.commit()

        return registration

    @staticmethod
    def get_registration(contest_id, user_id):

        return ContestRegistration.query.filter_by(
            contest_id=contest_id,
            user_id=user_id
        ).first()

    @staticmethod
    def delete_registration(registration):

        db.session.delete(registration)
        db.session.commit()

    @staticmethod
    def get_participants(contest_id):

        return ContestRegistration.query.filter_by(
            contest_id=contest_id
        ).all()
    @staticmethod
    def add_problem(contest_problem):

        db.session.add(contest_problem)
        db.session.commit()

        return contest_problem
    @staticmethod
    def get_problem(contest_id, problem_id):

        return ContestProblem.query.filter_by(

        contest_id=contest_id,

        problem_id=problem_id

    ).first()
    @staticmethod
    def remove_problem(contest_problem):

        db.session.delete(contest_problem)

        db.session.commit()
    @staticmethod
    def get_problems(contest_id):

        return ContestProblem.query.filter_by(

        contest_id=contest_id

    ).all()
