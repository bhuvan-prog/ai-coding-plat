from uuid import uuid4
import os
import json

from app.ai.ai_client import client

from app.resume.parser import ResumeParser
from app.resume.prompts import resume_analysis_prompt
from app.resume.job_match_prompt import job_match_prompt
from app.resume.report_generator import ResumeReportGenerator

from app.models.resume_analysis import ResumeAnalysis
from app.repositories.resume_repository import ResumeRepository


class ResumeService:

    MODEL = os.getenv("AI_MODEL", "openai/gpt-4o-mini")
    MAX_TOKENS = 1200
    TEMPERATURE = 0.2

    @staticmethod
    def _ask_ai(prompt):

        response = client.chat.completions.create(

            model=ResumeService.MODEL,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=ResumeService.TEMPERATURE,

            max_tokens=ResumeService.MAX_TOKENS

        )

        content = response.choices[0].message.content.strip()

        # Remove markdown code fences
        if content.startswith("```json"):
            content = content[7:]

        if content.startswith("```"):
            content = content[3:]

        if content.endswith("```"):
            content = content[:-3]

        content = content.strip()

        from werkzeug.exceptions import BadGateway
        try:
            parsed = json.loads(content)
        except ValueError as error:
            raise BadGateway("Invalid AI response") from error
        if not isinstance(parsed, dict):
            raise BadGateway("Invalid AI response")
        return parsed

    @staticmethod
    def analyze(file_path, user_id):

        resume_text = ResumeParser.extract_text(file_path)

        prompt = resume_analysis_prompt(
            resume_text
        )

        result = ResumeService._ask_ai(prompt)

        from werkzeug.exceptions import BadGateway
        if not isinstance(result.get("ats_score"), (int, float)):
            raise BadGateway("Missing ATS score")
        for key in ("skills", "missing_skills", "strengths", "improvements"):
            if not isinstance(result.get(key), list):
                result[key] = []
            result[key] = [str(item) for item in result[key]]
        result["summary"] = str(result.get("summary", ""))
        # --------------------------
        # Create Reports Folder
        # --------------------------

        BASE_DIR = os.path.abspath(
            os.path.dirname(__file__)
        )

        report_folder = os.path.abspath(
            os.path.join(
                BASE_DIR,
                "..",
                "reports"
            )
        )

        os.makedirs(
            report_folder,
            exist_ok=True
        )

        filename = os.path.splitext(
            os.path.basename(file_path)
        )[0]

        report_path = os.path.join(
            report_folder,
            f"{uuid4().hex}.pdf"
        )

        # --------------------------
        # Generate PDF Report
        # --------------------------

        ResumeReportGenerator.generate(
            result,
            report_path
        )

        if not os.path.exists(report_path):

            raise FileNotFoundError(
                f"PDF Report was not created: {report_path}"
            )

        # --------------------------
        # Save to Database
        # --------------------------

        resume = ResumeAnalysis(

            user_id=user_id,

            file_name=os.path.basename(file_path),

            ats_score=result.get("ats_score", 0),

            summary=result.get("summary", ""),

            skills=result.get("skills", []),

            missing_skills=result.get(
                "missing_skills",
                []
            ),

            strengths=result.get(
                "strengths",
                []
            ),

            improvements=result.get(
                "improvements",
                []
            ),

            raw_analysis=result,

            report_path=report_path

        )

        ResumeRepository.save(resume)

        return {

            "success": True,

            "analysis": result,

            "report": f"/api/resume/report/{resume.id}"

        }, 200

    @staticmethod
    def match(file_path, job_description):

        resume_text = ResumeParser.extract_text(
            file_path
        )

        prompt = job_match_prompt(
            resume_text,
            job_description
        )

        result = ResumeService._ask_ai(prompt)

        return {

            "success": True,

            "analysis": result

        }, 200

    @staticmethod
    def history(user_id):

        resumes = ResumeRepository.get_all(
            user_id
        )

        history = []

        for resume in resumes:

            history.append({

                "id": resume.id,

                "file_name": resume.file_name,

                "ats_score": resume.ats_score,

                "summary": resume.summary,

                "skills": resume.skills,

                "missing_skills": resume.missing_skills,

                "report": f"/api/resume/report/{resume.id}",

                "created_at": resume.created_at

            })

        return history, 200

    @staticmethod
    def details(resume_id):

        resume = ResumeAnalysis.query.get(
            resume_id
        )

        if resume is None:

            return {

                "success": False,

                "message": "Resume analysis not found"

            }, 404

        return {

            "success": True,

            "analysis": resume.raw_analysis,

            "report": f"/api/resume/report/{resume.id}"

        }, 200