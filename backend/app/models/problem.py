from app.extensions import db
from app.database import BaseModel


class Problem(BaseModel):

    __tablename__ = "problems"

    title = db.Column(
        db.String(200),
        nullable=False
    )

    description = db.Column(
        db.Text,
        nullable=False
    )

    difficulty = db.Column(
        db.String(20),
        nullable=False
    )

    tags = db.Column(
        db.String(255)
    )

    starter_code = db.Column(
        db.Text
    )

    solution = db.Column(
        db.Text
    )

    test_cases = db.Column(
        db.JSON
    )

    created_by = db.Column(
        db.Integer,
        nullable=True
    )

    def __repr__(self):

        return f"<Problem {self.title}>"