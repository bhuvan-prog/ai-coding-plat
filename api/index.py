import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))
from app import create_app
from app.models import Problem
from app.seed import seed_examples

app = create_app()
with app.app_context():
    if not Problem.query.first():
        seed_examples()

from vercel.headers import HeadersContext, headers_from_wsgi_environ

flask_handler = app.wsgi_app


def platform_request(environ, start_response):
    with HeadersContext(headers_from_wsgi_environ(environ)).use():
        return flask_handler(environ, start_response)


app.wsgi_app = platform_request
