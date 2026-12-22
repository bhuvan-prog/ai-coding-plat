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
        from zipfile import ZipFile
        from werkzeug.exceptions import BadRequest
        try:
            if file_path.lower().endswith(".pdf"):
                text = ResumeParser.parse_pdf(file_path)
            else:
                with ZipFile(file_path) as archive:
                    if sum(f.file_size for f in archive.infolist()) > 20_000_000:
                        raise ValueError("Document too large")
                text = ResumeParser.parse_docx(file_path)
        except Exception as exc:
            raise BadRequest("Choose a readable PDF or DOCX document") from exc
        if not text.strip() or len(text) > 40000:
            raise BadRequest("Upload a text résumé of up to 40,000 characters")
        return text
