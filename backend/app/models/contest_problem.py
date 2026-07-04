from app.extensions import db
from app.database import BaseModel


class ContestProblem(BaseModel):

    __tablename__ = "contest_problems"

    contest_id = db.Column(
        db.Integer,
        db.ForeignKey("contests.id"),
        nullable=False
    )

    problem_id = db.Column(
        db.Integer,
        db.ForeignKey("problems.id"),
        nullable=False
    )

    points = db.Column(
        db.Integer,
        default=100
    )