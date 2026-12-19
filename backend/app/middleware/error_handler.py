from flask import current_app
from werkzeug.exceptions import HTTPException


def register_error_handlers(app):
    @app.errorhandler(Exception)
    def handle_exception(error):
        if isinstance(error, HTTPException):
            response = error.get_response()
            response.data = current_app.json.dumps(dict(success=False, message=error.description))
            response.content_type = "application/json"
            return response
        current_app.logger.error("Request failed (%s)", type(error).__name__)
        return {"success": False, "message": "Internal server error"}, 500
