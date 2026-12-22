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

    @patch.dict(os.environ, {"JUDGE0_URL": "https://runner.invalid"})
    @patch("app.services.execution_service.requests.post")
    def test_languages(self, post):
        post.return_value.json.return_value = {"status": {"id": 3}, "stdout": "5"}
        for language, identifier in (("python", 71), ("javascript", 63), ("java", 62), ("cpp", 54)):
            response = self.client.post("/api/execute", headers=self.headers,
                                        json=dict(language=language, code="example"))
            self.assertEqual(response.json["stdout"], "5")
            self.assertEqual(post.call_args.kwargs["json"]["language_id"], identifier)

    @patch.dict(os.environ, {"OPENROUTER_API_KEY": "mock"})
    @patch("app.ai.ai_client.client.chat.completions.create")
    def test_coaching(self, create):
        from unittest.mock import Mock
        choice = Mock()
        create.return_value.choices = [choice]
        choice.message.content = "feedback"
        for action, key in (("hint", "hint"), ("debug", "debug"), ("review", "review"),
                            ("explain", "explanation"), ("complexity", "analysis"),
                            ("optimize", "optimization")):
            response = self.client.post("/api/ai/" + action, headers=self.headers,
                                        json=dict(problem="Sum", code="print(1)"))
            self.assertEqual(response.json[key], "feedback")
        choice.message.content = '{"questions":[{"question":"What is a list?"}]}'
        response = self.client.post("/api/interview/generate", headers=self.headers,
                                    json=dict(company="Example", role="Engineer", level="Junior"))
        self.assertEqual(response.json["questions"][0]["question"], "What is a list?")

    def test_bad_execution_payload(self):
        response = self.client.post("/api/execute", headers=self.headers, json=[])
        self.assertEqual(response.status_code, 400)

    @patch.dict(os.environ, {"OPENROUTER_API_KEY": "mock"})
    def test_invalid_pdf(self):
        from io import BytesIO
        response = self.client.post("/api/resume/analyze", headers=self.headers,
                                    data={"resume": (BytesIO(b"invalid"), "bad.pdf")})
        self.assertEqual(response.status_code, 400)
