from flask import abort
from app.extensions import limiter


def credentials(register=False):
    data = request.get_json()
    if not isinstance(data, dict):
        abort(400)
    email = data.get("email")
    password = data.get("password")
    if not isinstance(email, str) or "@" not in email or len(email) > 120:
        abort(400, "Enter a valid email")
    if not isinstance(password, str) or not password:
        abort(400, "Password required")
    if register:
        name = data.get("full_name")
        if not isinstance(name, str) or not 1 <= len(name.strip()) <= 100:
            abort(400, "Enter your name")
        if len(password) < 8 or len(password.encode()) > 72:
            abort(400, "Use at least 8 characters and at most 72 bytes")
    data["email"] = email.strip().lower()
    return data


from flask import Blueprint
from flask import request

from app.services.auth_service import (
    AuthService
)
from flask_jwt_extended import jwt_required

auth_bp = Blueprint(

    "auth",

    __name__,

    url_prefix="/api/auth"

)


@auth_bp.route(

    "/register",

    methods=["POST"]

)

@limiter.limit("10 per minute")
def register():

    data = credentials(True)

    return AuthService.register(data)
@auth_bp.route(

    "/login",

    methods=["POST"]

)
@limiter.limit("10 per minute")
def login():

    data = credentials()

    return AuthService.login(data)
@auth_bp.route(

    "/profile",

    methods=["GET"]

)

@jwt_required()

def profile():

    return AuthService.get_profile()