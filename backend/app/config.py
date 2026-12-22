import os
from dotenv import load_dotenv
from sqlalchemy.engine import URL

load_dotenv()


class Config:
    SECRET_KEY = os.environ["SECRET_KEY"]
    JWT_SECRET_KEY = os.environ["JWT_SECRET_KEY"]
    if min(len(SECRET_KEY), len(JWT_SECRET_KEY)) < 32:
        raise RuntimeError("Configure long random application and JWT keys")
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL") or URL.create(
        "mysql+pymysql", username=os.environ["MYSQL_USER"],
        password=os.environ["MYSQL_PASSWORD"], host=os.getenv("MYSQL_HOST", "mysql"),
        port=int(os.getenv("MYSQL_PORT", 3306)), database=os.environ["MYSQL_DB"]
    )
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}
    if os.getenv("DATABASE_URL", "").startswith("postgresql+psycopg"):
        SQLALCHEMY_ENGINE_OPTIONS["connect_args"] = {"prepare_threshold": None, "connect_timeout": 8}
    MAX_CONTENT_LENGTH = 5 * 1024 * 1024
    RATELIMIT_STORAGE_URI = os.getenv("REDIS_URL", "memory://")
    RATELIMIT_DEFAULT = "120 per minute"
    CORS_ORIGINS = os.getenv("WEB_ORIGIN", "http://localhost:5173").split(",")
    REDIS_HOST = os.getenv("REDIS_HOST", "redis")
    REDIS_PORT = 6379
