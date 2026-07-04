import os

from dotenv import load_dotenv

load_dotenv()


class Config:

    # ======================================
    # Flask
    # ======================================

    SECRET_KEY = os.getenv(
        "SECRET_KEY"
    )

    # ======================================
    # JWT
    # ======================================

    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY"
    )

    # ======================================
    # Database
    # ======================================

    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://"
        f"{os.getenv('MYSQL_USER')}:"
        f"{os.getenv('MYSQL_PASSWORD')}@"
        f"{os.getenv('MYSQL_HOST')}:"
        f"{os.getenv('MYSQL_PORT')}/"
        f"{os.getenv('MYSQL_DB')}"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # ======================================
    # Redis
    # ======================================

    REDIS_HOST = os.getenv(
        "REDIS_HOST"
    )

    REDIS_PORT = int(
        os.getenv(
            "REDIS_PORT",
            6379
        )
    )

    # ======================================
    # AI
    # ======================================

    OPENROUTER_API_KEY = os.getenv(
        "OPENROUTER_API_KEY"
    )