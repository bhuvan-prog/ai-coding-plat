FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && useradd --create-home platform
COPY app ./app
COPY run.py .
RUN mkdir -p app/reports && chown platform app/reports
USER platform
EXPOSE 5000
CMD ["gunicorn","--bind=0.0.0.0:5000","--timeout=180","--threads=4","run:app"]
