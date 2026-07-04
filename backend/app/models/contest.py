from app.extensions import db
from app.database import BaseModel


class Contest(BaseModel):

    __tablename__ = "contests"

    title = db.Column(
        db.String(255),
        nullable=False
    )

    description = db.Column(
        db.Text
    )

    start_time = db.Column(
        db.DateTime,
        nullable=False
    )

    end_time = db.Column(
        db.DateTime,
        nullable=False
    )

    duration = db.Column(
        db.Integer,
        nullable=False
    )

    difficulty = db.Column(
        db.String(50)
    )

    status = db.Column(
        db.String(20),
        default="UPCOMING"
    )

    created_by = db.Column(
        db.Integer,
        nullable=False
    )