import pdfplumber
from docx import Document


class ResumeParser:

    @staticmethod
    def parse_pdf(file_path):

        text = ""

        with pdfplumber.open(file_path) as pdf:

            for page in pdf.pages:

                page_text = page.extract_text()

                if page_text:
                    text += page_text + "\n"

        return text

    @staticmethod
    def parse_docx(file_path):

        doc = Document(file_path)

        text = ""

        for paragraph in doc.paragraphs:

            text += paragraph.text + "\n"

        return text

    @staticmethod
    def extract_text(file_path):

        if file_path.lower().endswith(".pdf"):

            return ResumeParser.parse_pdf(file_path)

        if file_path.lower().endswith(".docx"):

            return ResumeParser.parse_docx(file_path)

        raise ValueError("Unsupported file format")