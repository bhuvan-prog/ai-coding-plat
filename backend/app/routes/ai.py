from flask import Blueprint, request

from app.services.ai_service import AIService

ai_bp = Blueprint(
    "ai",
    __name__,
    url_prefix="/api/ai"
)


# ----------------------------------------
# AI Hint
# ----------------------------------------

@ai_bp.route("/hint", methods=["POST"])
def get_hint():

    data = request.get_json()

    return AIService.get_hint(
        data["problem"],
        data["code"]
    )


# ----------------------------------------
# AI Code Review
# ----------------------------------------

@ai_bp.route("/review", methods=["POST"])
def review_code():

    data = request.get_json()

    return AIService.review(
        data["problem"],
        data["code"]
    )


# ----------------------------------------
# AI Explain Code
# ----------------------------------------

@ai_bp.route("/explain", methods=["POST"])
def explain_code():

    data = request.get_json()

    return AIService.explain(
        data["code"]
    )


# ----------------------------------------
# AI Complexity Analysis
# ----------------------------------------

@ai_bp.route("/complexity", methods=["POST"])
def complexity():

    data = request.get_json()

    return AIService.complexity(
        data["code"]
    )


# ----------------------------------------
# AI Debugger
# ----------------------------------------

@ai_bp.route("/debug", methods=["POST"])
def debug():

    data = request.get_json()

    return AIService.debug(
        data["code"]
    )


# ----------------------------------------
# AI Optimizer
# ----------------------------------------

@ai_bp.route("/optimize", methods=["POST"])
def optimize():

    data = request.get_json()

    return AIService.optimize(
        data["code"]
    )