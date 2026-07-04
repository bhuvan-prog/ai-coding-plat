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

def register():

    data = request.get_json()

    return AuthService.register(data)
@auth_bp.route(

    "/login",

    methods=["POST"]

)
def login():

    data = request.get_json()

    return AuthService.login(data)
@auth_bp.route(

    "/profile",

    methods=["GET"]

)

@jwt_required()

def profile():

    return AuthService.get_profile()