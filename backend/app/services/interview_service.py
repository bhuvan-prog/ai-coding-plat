import os
import json

from app.ai.ai_client import client
from app.interview.prompts import generate_questions_prompt, evaluate_answer_prompt


class InterviewService:

    MODEL = os.getenv("AI_MODEL", "openai/gpt-4o-mini")

    @staticmethod
    def _ask_ai(prompt, max_tokens=800):
        response = client.chat.completions.create(
            model=InterviewService.MODEL,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=max_tokens,
            temperature=0.5
        )
        content = response.choices[0].message.content.strip()
        # Strip markdown fences if present
        if content.startswith("```json"):
            content = content[7:]
        if content.startswith("```"):
            content = content[3:]
        if content.endswith("```"):
            content = content[:-3]
        return content.strip()

    @staticmethod
    def generate(company, role, level):
        prompt = generate_questions_prompt(company, role, level)
        raw = InterviewService._ask_ai(prompt)
        try:
            parsed = json.loads(raw)
            questions = parsed.get("questions") if isinstance(parsed, dict) else parsed
        except Exception:
            questions = [raw]
        if not isinstance(questions, list) or not questions:
            return {"message": "Invalid interview response"}, 502
        return {"success": True, "questions": questions}, 200

    @staticmethod
    def evaluate(question, answer):
        prompt = evaluate_answer_prompt(question, answer)
        raw = InterviewService._ask_ai(prompt)
        try:
            parsed = json.loads(raw)
        except Exception:
            parsed = {"raw": raw}
        return {"success": True, "evaluation": parsed}, 200
