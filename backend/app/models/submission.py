from app.extensions import db
from app.database import BaseModel


class Submission(BaseModel):

    __tablename__ = "submissions"

    user_id = db.Column(
        db.Integer,
        nullable=False
    )

    problem_id = db.Column(
        db.Integer,
        nullable=False
    )

    language = db.Column(
        db.String(30),
        nullable=False
    )

    source_code = db.Column(
        db.Text,
        nullable=False
    )

    verdict = db.Column(
        db.String(50),
        nullable=False,
        default="Pending"
    )

    execution_time = db.Column(
        db.Float,
        default=0
    )

    memory_used = db.Column(
        db.Float,
        default=0
    )

    output = db.Column(
        db.Text
    )
    contest_id = db.Column(

    db.Integer,

    db.ForeignKey("contests.id"),

    nullable=True

)