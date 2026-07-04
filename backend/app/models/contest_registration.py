from app.extensions import db
from app.database import BaseModel


class ContestRegistration(BaseModel):

    __tablename__ = "contest_registrations"

    contest_id = db.Column(
        db.Integer,
        db.ForeignKey("contests.id"),
        nullable=False
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    score = db.Column(
        db.Integer,
        default=0
    )

    solved = db.Column(
        db.Integer,
        default=0
    )

    penalty = db.Column(
        db.Integer,
        default=0
    )

    rank = db.Column(
        db.Integer
    )