import os

from flask import request, g, abort
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from app.extensions import db
from app.models.user import User


def authorize():
    if not request.blueprint or request.method == "OPTIONS":
        return
    action = request.endpoint.split(".")[-1]
    if request.blueprint == "auth" and action in ("login", "register"):
        return
    verify_jwt_in_request()
    g.uid = int(get_jwt_identity())
    user = db.session.get(User, g.uid)
    if not user or not user.is_active:
        abort(401)
    if request.view_args.get("user_id", g.uid) != g.uid:
        abort(403)
    if request.method in ("POST", "PUT", "DELETE") and action not in ("register", "unregister") and (
        request.path.startswith(("/api/problems", "/api/contest"))
    ) and user.role != "admin":
        abort(403)
    if request.path == "/api/submissions" and request.method in ("GET", "HEAD") and user.role != "admin":
        abort(403)
    if request.path.startswith(("/api/ai/", "/api/interview/", "/api/resume/")) and request.method == "POST":
        if not os.getenv("OPENROUTER_API_KEY"):
            return {"message": "AI provider is not configured"}, 503
