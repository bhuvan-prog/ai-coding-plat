from flask import Blueprint

from app.services.dashboard_service import DashboardService

dashboard_bp = Blueprint(

    "dashboard",

    __name__,

    url_prefix="/api/dashboard"

)


@dashboard_bp.route(

    "",

    methods=["GET"]

)
def dashboard():

    return DashboardService.get_dashboard()