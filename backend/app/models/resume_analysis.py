from app.extensions import db
from app.database import BaseModel


class ResumeAnalysis(BaseModel):

    __tablename__ = "resume_analysis"

    user_id = db.Column(
        db.Integer,
        nullable=False
    )

    file_name = db.Column(
        db.String(255),
        nullable=False
    )

    ats_score = db.Column(
        db.Integer,
        default=0
    )

    summary = db.Column(
        db.Text
    )

    skills = db.Column(
        db.JSON
    )

    missing_skills = db.Column(
        db.JSON
    )

    strengths = db.Column(
        db.JSON
    )

    improvements = db.Column(
        db.JSON
    )

    raw_analysis = db.Column(
        db.JSON
    )
    report_path = db.Column(
    db.String(255)
)