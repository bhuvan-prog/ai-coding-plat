import os
from tempfile import TemporaryDirectory
from flask import Blueprint, request, send_file, abort, g
from werkzeug.utils import secure_filename
from app.models.resume_analysis import ResumeAnalysis
from app.services.resume_service import ResumeService

resume_bp = Blueprint("resume", __name__, url_prefix="/api/resume")


@resume_bp.post("/analyze")
@resume_bp.post("/match")
def process():
    file = request.files.get("resume")
    name = secure_filename(file.filename or "") if file else ""
    if not name.lower().endswith((".pdf", ".docx")) or len(name) > 180:
        abort(400, "Choose a PDF or DOCX document")
    with TemporaryDirectory() as folder:
        path = os.path.join(folder, name)
        file.save(path)
        if request.path.endswith("/match"):
            jd = request.form.get("job_description", "").strip()
            if not jd:
                abort(400, "Job description required")
            return ResumeService.match(path, jd)
        return ResumeService.analyze(path, g.uid)


@resume_bp.get("/history/<int:user_id>")
def history(user_id):
    return ResumeService.history(user_id)


def owned(resume_id):
    return ResumeAnalysis.query.filter_by(id=resume_id, user_id=g.uid).first_or_404()


@resume_bp.get("/details/<int:resume_id>")
def details(resume_id):
    owned(resume_id)
    return ResumeService.details(resume_id)


@resume_bp.get("/report/<int:resume_id>")
def report(resume_id):
    from io import BytesIO
    from app.resume.report_generator import ResumeReportGenerator
    analysis = owned(resume_id).raw_analysis
    with TemporaryDirectory() as folder:
        path = os.path.join(folder, "analysis.pdf")
        ResumeReportGenerator.generate(analysis, path)
        with open(path, "rb") as report_file:
            data = BytesIO(report_file.read())
    return send_file(data, mimetype="application/pdf", as_attachment=True, download_name="analysis.pdf")
