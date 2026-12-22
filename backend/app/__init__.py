from flask import Flask

from app.config import Config

from app.extensions import (
    db,
    bcrypt,
    jwt,
    migrate,
    cors,
    limiter
)

from app.middleware.error_handler import (
    register_error_handlers
)

from app.utils.logger import logger


def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    # ======================================
    # Initialize Extensions
    # ======================================

    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)

    migrate.init_app(app, db)

    cors.init_app(app)

    limiter.init_app(app)

    register_error_handlers(app)
    from app.access import authorize
    app.before_request(authorize)
    from app.seed import seed
    app.cli.add_command(seed)

    logger.info("Application Started Successfully.")

    # ======================================
    # JWT Error Handlers
    # ======================================

    @jwt.expired_token_loader
    def expired_token(jwt_header, jwt_payload):
        return {
            "success": False,
            "message": "Token has expired"
        }, 401

    @jwt.invalid_token_loader
    def invalid_token(error):
        return {
            "success": False,
            "message": "Invalid token"
        }, 401

    @jwt.unauthorized_loader
    def missing_token(error):
        return {
            "success": False,
            "message": "Authorization token missing"
        }, 401

    # ======================================
    # Health APIs
    # ======================================

    @app.route("/")
    def home():
        return {
            "message": "AI Coding Platform Backend"
        }

    @app.route("/health")
    def health():
        return {
            "status": "healthy"
        }

    # ======================================
    # Import ALL Models BEFORE create_all()
    # ======================================

    with app.app_context():

        from app.models.user import User
        from app.models.problem import Problem
        from app.models.submission import Submission
        from app.models.resume_analysis import ResumeAnalysis
        from app.models.contest import Contest
        from app.models.contest_problem import ContestProblem
        from app.models.contest_registration import ContestRegistration

        from app.usage import RequestBudget
        db.create_all()

    # ======================================
    # Register Blueprints
    # ======================================

    from app.routes.auth import auth_bp
    from app.routes.problem import problem_bp
    from app.routes.execution import execution_bp
    from app.routes.submission import submission_bp
    from app.routes.ai import ai_bp
    from app.routes.resume import resume_bp
    from app.routes.interview import interview_bp
    from app.routes.contest import contest_bp
    from app.routes.dashboard import dashboard_bp

    app.register_blueprint(
        dashboard_bp
    )

    app.register_blueprint(auth_bp)
    app.register_blueprint(problem_bp)
    app.register_blueprint(execution_bp)
    app.register_blueprint(submission_bp)
    app.register_blueprint(ai_bp)
    app.register_blueprint(resume_bp)
    app.register_blueprint(interview_bp)
    app.register_blueprint(
    contest_bp
)

    return app