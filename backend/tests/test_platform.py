import os
import unittest
from unittest.mock import patch

os.environ.update(DATABASE_URL="sqlite://", SECRET_KEY="a"*40, JWT_SECRET_KEY="b"*40,
                  REDIS_URL="memory://", OPENROUTER_API_KEY="", JUDGE0_URL="")

from app import create_app
from app.models import Problem, Submission


class PlatformTest(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.client = self.app.test_client()
        result = self.app.test_cli_runner().invoke(args=["seed"])
        self.assertEqual(result.exit_code, 0, result.output)
        credentials = dict(email="tester@example.org", password="longpassword", full_name="Test")
        self.assertEqual(self.client.post("/api/auth/register", json=credentials).status_code, 201)
        login = self.client.post("/api/auth/login", json=credentials)
        self.headers = {"Authorization": "Bearer " + login.json["access_token"]}

    def test_access(self):
        self.assertEqual(self.client.get("/api/dashboard").status_code, 401)
        for path in ("resume/history/2", "submissions/user/2", "submissions"):
            self.assertEqual(self.client.get("/api/"+path, headers=self.headers).status_code, 403)
        for path in ("problems", "contest"):
            self.assertEqual(self.client.post("/api/"+path, headers=self.headers, json={}).status_code, 403)
        self.assertEqual(self.client.get("/api/dashboard", headers=self.headers).json["data"]["submissions"], 0)

    def test_runner_unavailable(self):
        response = self.client.post("/api/execute", headers=self.headers,
                                    json=dict(language="python", code="print(1)"))
        self.assertEqual(response.status_code, 503)

    @patch("app.services.submission_service.ExecutionService.execute")
    def test_grading(self, execute):
        execute.return_value = (dict(stdout="wrong", stderr="", exit_code=0, time=0, memory=10), 200)
        response = self.client.post("/api/submissions", headers=self.headers, json=dict(
            problem_id=1, language="python", source_code="print('wrong')", verdict="Accepted", user_id=2))
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json["verdict"], "Wrong Answer")
        with self.app.app_context():
            self.assertEqual(Submission.query.one().user_id, 1)
            self.assertEqual(Problem.query.count(), 3)
