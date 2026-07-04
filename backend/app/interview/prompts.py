def generate_questions_prompt(company, role, level):
    return f"""You are a Senior Interviewer at {company}.

Generate 5 interview questions for a {role} candidate at {level} difficulty level.

Return ONLY valid JSON in this format, no markdown fences:
{{
    "questions": [
        {{"type": "technical", "question": "..."}}
    ]
}}"""


def evaluate_answer_prompt(question, answer):
    return f"""You are a FAANG interviewer evaluating a candidate answer.

Question:
{question}

Candidate Answer:
{answer}

Return ONLY valid JSON, no markdown fences:
{{
    "score": 8,
    "strengths": ["..."],
    "weaknesses": ["..."],
    "ideal_answer": "...",
    "communication": "Good",
    "confidence": "Medium",
    "overall_feedback": "..."
}}"""
