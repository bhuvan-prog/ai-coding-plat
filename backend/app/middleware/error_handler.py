from flask import jsonify

from app.utils.logger import logger


def register_error_handlers(app):

    @app.errorhandler(404)
    def not_found(error):

        logger.warning(
            f"404 Error : {error}"
        )

        return jsonify({

            "success": False,

            "message": "Resource not found"

        }), 404

    @app.errorhandler(500)
    def internal_server_error(error):

        logger.error(
            f"500 Error : {error}"
        )

        return jsonify({

            "success": False,

            "message": "Internal Server Error"

        }), 500

    @app.errorhandler(Exception)
    def handle_exception(error):

        logger.exception(error)

        return jsonify({

            "success": False,

            "message": str(error)

        }), 500