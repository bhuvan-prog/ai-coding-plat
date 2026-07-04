def resume_analysis_prompt(resume_text):

    return f"""
You are an expert ATS Resume Analyzer.

Analyze this resume.

Resume:

{resume_text}

Return ONLY valid JSON.

{{
    "ats_score":90,

    "summary":"",

    "skills":[

    ],

    "missing_skills":[

    ],

    "projects":[

    ],

    "education":[

    ],

    "strengths":[

    ],

    "weaknesses":[

    ],

    "grammar":[

    ],

    "improvements":[

    ],

    "interview_questions":[

    ]
}}

Do not return markdown.
Do not wrap JSON in ``` blocks.
"""