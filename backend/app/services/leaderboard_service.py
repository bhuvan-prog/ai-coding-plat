from app.models.contest_registration import (
    ContestRegistration
)

from app.extensions import db


class LeaderboardService:

    @staticmethod
    def update(contest_id):

        registrations = ContestRegistration.query.filter_by(

            contest_id=contest_id

        ).order_by(

            ContestRegistration.score.desc(),

            ContestRegistration.penalty.asc()

        ).all()

        rank = 1

        for registration in registrations:

            registration.rank = rank

            rank += 1

        db.session.commit()

        return registrations