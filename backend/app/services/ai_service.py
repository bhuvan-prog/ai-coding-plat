import os
from app.ai.ai_client import client


class AIService:

    MODEL = os.getenv("AI_MODEL", "openai/gpt-4o-mini")

    MAX_TOKENS = 500

    TEMPERATURE = 0.2

    @staticmethod
    def _ask_ai(prompt):

        response = client.chat.completions.create(

            model=AIService.MODEL,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            max_tokens=AIService.MAX_TOKENS,

            temperature=AIService.TEMPERATURE

        )

        return response.choices[0].message.content

    # ----------------------------------
    # AI Hint
    # ----------------------------------

    @staticmethod
    def get_hint(problem, code):

        prompt = f"""
You are an expert coding mentor.

Problem:
{problem}

User Code:
{code}

Give ONLY a hint.

Do not reveal the full solution.

Guide the user toward solving the problem.
"""

        hint = AIService._ask_ai(prompt)

        return {

            "success": True,

            "hint": hint

        }, 200

    # ----------------------------------
    # AI Code Review
    # ----------------------------------

    @staticmethod
    def review(problem, code):

        prompt = f"""
You are a Senior Software Engineer.

Review this solution.

Problem:

{problem}

Code:

{code}

Return:

Overall Score: x/10

Strengths:
-

Weaknesses:
-

Time Complexity:

Space Complexity:

Suggestions:
-

Do NOT rewrite the code.
"""

        review = AIService._ask_ai(prompt)

        return {

            "success": True,

            "review": review

        }, 200

    # ----------------------------------
    # AI Explain Code
    # ----------------------------------

    @staticmethod
    def explain(code):

        prompt = f"""
Explain this code.

Code:

{code}

Explain:

1. Overall algorithm

2. Line by line

3. Dry run

4. Final output
"""

        explanation = AIService._ask_ai(prompt)

        return {

            "success": True,

            "explanation": explanation

        }, 200

    # ----------------------------------
    # AI Complexity
    # ----------------------------------

    @staticmethod
    def complexity(code):

        prompt = f"""
Analyze this code.

Code:

{code}

Return:

Time Complexity

Space Complexity

Reason
"""

        result = AIService._ask_ai(prompt)

        return {

            "success": True,

            "analysis": result

        }, 200

    # ----------------------------------
    # AI Debugger
    # ----------------------------------

    @staticmethod
    def debug(code):

        prompt = f"""
Find bugs in this code.

Code:

{code}

Return:

Syntax Errors

Logical Errors

Edge Cases

Fix Suggestions
"""

        result = AIService._ask_ai(prompt)

        return {

            "success": True,

            "debug": result

        }, 200

    # ----------------------------------
    # AI Optimization
    # ----------------------------------

    @staticmethod
    def optimize(code):

        prompt = f"""
Optimize this code.

Code:

{code}

Return:

Optimized Algorithm

Time Complexity

Space Complexity

Why it is better

Best Practices
"""

        result = AIService._ask_ai(prompt)

        return {

            "success": True,

            "optimization": result

        }, 200