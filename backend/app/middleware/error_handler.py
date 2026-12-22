from flask import current_app, request
from werkzeug.exceptions import HTTPException


def register_error_handlers(app):
    @app.errorhandler(Exception)
    def handle_exception(error):
        if isinstance(error, HTTPException):
            response = error.get_response()
            response.data = current_app.json.dumps(dict(success=False, message=error.description))
            response.content_type = "application/json"
            return response
        if type(error).__module__.startswith("openai"):
            current_app.logger.warning("AI provider error %s status %s", type(error).__name__, getattr(error, "status_code", None))
            from app.ai.practice import coaching, interview
            action = request.path.split("/")[-1]
            if request.blueprint == "ai":
                return coaching(action, request.get_json())
            if request.blueprint == "interview":
                return interview(action, request.get_json())
            return {"message": "AI service unavailable"}, 503
        current_app.logger.error("Request failed (%s)", type(error).__name__)
        return {"success": False, "message": "Internal server error"}, 500
