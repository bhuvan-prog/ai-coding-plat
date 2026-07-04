import os

from flask import Blueprint
from flask import request
from flask import send_file
from app.models.resume_analysis import ResumeAnalysis

from app.services.resume_service import ResumeService

resume_bp = Blueprint(

    "resume",

    __name__,

    url_prefix="/api/resume"

)


# ----------------------------------------
# Analyze Resume
# ----------------------------------------

@resume_bp.route(

    "/analyze",

    methods=["POST"]

)

def analyze():

    if "resume" not in request.files:

        return {

            "success": False,

            "message": "Resume file missing"

        }, 400

    if "user_id" not in request.form:

        return {

            "success": False,

            "message": "user_id missing"

        }, 400

    file = request.files["resume"]

    user_id = int(request.form["user_id"])

    os.makedirs(

        "uploads",

        exist_ok=True

    )

    path = os.path.join(

        "uploads",

        file.filename

    )

    file.save(path)

    return ResumeService.analyze(

        path,

        user_id

    )


# ----------------------------------------
# Job Match
# ----------------------------------------

@resume_bp.route(

    "/match",

    methods=["POST"]

)

def match():

    if "resume" not in request.files:

        return {

            "success": False,

            "message": "Resume file missing"

        }, 400

    if "job_description" not in request.form:

        return {

            "success": False,

            "message": "Job Description missing"

        }, 400

    file = request.files["resume"]

    jd = request.form["job_description"]

    os.makedirs(

        "uploads",

        exist_ok=True

    )

    path = os.path.join(

        "uploads",

        file.filename

    )

    file.save(path)

    return ResumeService.match(

        path,

        jd

    )


# ----------------------------------------
# Resume History
# ----------------------------------------

@resume_bp.route(

    "/history/<int:user_id>",

    methods=["GET"]

)

def history(user_id):

    return ResumeService.history(user_id)


# ----------------------------------------
# Resume Details
# ----------------------------------------

@resume_bp.route(

    "/details/<int:resume_id>",

    methods=["GET"]

)

def details(resume_id):

    return ResumeService.details(

        resume_id

    )


# ----------------------------------------
# Download PDF Report
# ----------------------------------------
@resume_bp.route(

    "/report/<int:resume_id>",

    methods=["GET"]

)

def report(resume_id):

    resume = ResumeAnalysis.query.get(resume_id)

    if not resume:

        return {

            "success": False,

            "message": "Resume not found"

        },404

    if not os.path.isfile(resume.report_path):

        return {

            "success": False,

            "message": f"Report file not found: {resume.report_path}"

        },404

    return send_file(

        resume.report_path,

        as_attachment=True

    )