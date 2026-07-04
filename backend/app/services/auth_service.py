from app.extensions import bcrypt
from app.models.user import User
from app.repositories.user_repository import UserRepository
from flask_jwt_extended import create_access_token
from flask_jwt_extended import get_jwt_identity


class AuthService:

    @staticmethod
    def register(data):

        existing_user = UserRepository.get_by_email(
            data["email"]
        )

        if existing_user:

            return {
                "success": False,
                "message": "Email already exists"
            }, 400

        hashed_password = bcrypt.generate_password_hash(
            data["password"]
        ).decode("utf-8")

        user = User(

            full_name=data["full_name"],

            email=data["email"],

            password_hash=hashed_password

        )

        UserRepository.create(user)

        return {

            "success": True,

            "message": "Registration Successful"

        }, 201
    @staticmethod
    def login(data):

        user = UserRepository.get_by_email(
            data["email"]
        )

        if not user:

            return {
                "success": False,
                "message": "Invalid Email or Password"
            }, 401

        valid = bcrypt.check_password_hash(

            user.password_hash,

            data["password"]

        )

        if not valid:

            return {
                "success": False,
                "message": "Invalid Email or Password"
            }, 401

        access_token = create_access_token(

            identity=str(user.id),

            additional_claims={

                "email": user.email,

                "role": user.role

            }

        )

        return {

            "success": True,

            "message": "Login Successful",

            "access_token": access_token,

            "user": {

                "id": user.id,

                "name": user.full_name,

                "email": user.email,

                "role": user.role

            }

        }, 200
    @staticmethod
    def get_profile():

        user_id = get_jwt_identity()

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {

                "success": False,

                "message": "User not found"

            }, 404

        return {

            "success": True,

            "user": {

                "id": user.id,

                "name": user.full_name,

                "email": user.email,

                "role": user.role,

                "is_active": user.is_active

            }

        }, 200