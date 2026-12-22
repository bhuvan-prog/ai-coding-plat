from html import escape
import os

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet


class ResumeReportGenerator:

    @staticmethod
    def generate(result, output_path):

        # Create parent directory if it doesn't exist
        os.makedirs(
            os.path.dirname(output_path),
            exist_ok=True
        )

        styles = getSampleStyleSheet()

        doc = SimpleDocTemplate(output_path)

        elements = []

        # --------------------------
        # Title
        # --------------------------

        elements.append(
            Paragraph(
                "Resume Analysis Report",
                styles["Title"]
            )
        )

        elements.append(
            Spacer(1, 20)
        )

        # --------------------------
        # Resume Score
        # --------------------------

        elements.append(
            Paragraph(
                f"<b>Resume Score:</b> {escape(str(result.get('ats_score', 0)))}/100",
                styles["Heading2"]
            )
        )

        elements.append(
            Spacer(1, 12)
        )

        # --------------------------
        # Summary
        # --------------------------

        elements.append(
            Paragraph(
                "<b>Summary</b>",
                styles["Heading2"]
            )
        )

        elements.append(
            Paragraph(
                escape(str(result.get("summary", ""))),
                styles["BodyText"]
            )
        )

        elements.append(
            Spacer(1, 12)
        )

        # --------------------------
        # Sections
        # --------------------------

        sections = [

            ("Skills", "skills"),

            ("Missing Skills", "missing_skills"),

            ("Strengths", "strengths"),

            ("Weaknesses", "weaknesses"),

            ("Grammar", "grammar"),

            ("Improvements", "improvements"),

            ("Interview Questions", "interview_questions")

        ]

        for title, key in sections:

            elements.append(
                Paragraph(
                    f"<b>{title}</b>",
                    styles["Heading2"]
                )
            )

            data = result.get(key, [])

            if isinstance(data, list):

                if len(data) == 0:

                    elements.append(
                        Paragraph(
                            "None",
                            styles["BodyText"]
                        )
                    )

                else:

                    for item in data:

                        if isinstance(item, dict):

                            for k, v in item.items():

                                elements.append(
                                    Paragraph(
                                        f"• <b>{escape(str(k))}</b>: {escape(str(v))}",
                                        styles["BodyText"]
                                    )
                                )

                        else:

                            elements.append(
                                Paragraph(
                                    f"• {escape(str(item))}",
                                    styles["BodyText"]
                                )
                            )

            else:

                elements.append(
                    Paragraph(
                        escape(str(data)),
                        styles["BodyText"]
                    )
                )

            elements.append(
                Spacer(1, 10)
            )

        # --------------------------
        # Generate PDF
        # --------------------------

        doc.build(elements)

        return output_path