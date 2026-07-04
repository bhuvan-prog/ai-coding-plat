from app.extensions import db
from app.models.resume_analysis import ResumeAnalysis


class ResumeRepository:

    @staticmethod
    def save(resume):

        db.session.add(resume)
        db.session.commit()

        return resume

    @staticmethod
    def get_all(user_id):

        return ResumeAnalysis.query.filter_by(

            user_id=user_id

        ).order_by(

            ResumeAnalysis.created_at.desc()

        ).all()