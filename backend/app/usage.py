"""Shared minute limits across serverless workers, kept separately per account."""
from time import time

from flask import abort
from sqlalchemy import text

from app.extensions import db


class RequestBudget(db.Model):
    __tablename__ = "request_budget"
    user_id = db.Column(db.Integer, primary_key=True)
    minute = db.Column(db.BigInteger, nullable=False)
    used = db.Column(db.Integer, nullable=False)


def reserve(user_id):
    if db.engine.dialect.name != "postgresql":
        return
    used = db.session.execute(text("""
        INSERT INTO request_budget (user_id, minute, used) VALUES (:uid, :minute, 1)
        ON CONFLICT (user_id) DO UPDATE SET
          used = CASE WHEN request_budget.minute = EXCLUDED.minute
                      THEN request_budget.used + 1 ELSE 1 END,
          minute = EXCLUDED.minute
        RETURNING used
    """), {"uid": user_id, "minute": int(time() // 60)}).scalar_one()
    db.session.commit()
    if used > 12:
        abort(429, "Please wait a minute before trying again.")
