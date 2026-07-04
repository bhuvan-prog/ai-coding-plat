from app.models.problem import Problem
from app.extensions import db


class ProblemRepository:

    @staticmethod
    def create(problem):
        db.session.add(problem)
        db.session.commit()
        return problem

    @staticmethod
    def get_all():
        return Problem.query.all()

    @staticmethod
    def get_by_id(problem_id):
        return Problem.query.get(problem_id)

    @staticmethod
    def update():
        db.session.commit()

    @staticmethod
    def delete(problem):
        db.session.delete(problem)
        db.session.commit()