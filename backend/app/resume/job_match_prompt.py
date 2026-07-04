def job_match_prompt(resume_text, job_description):

    return f"""
You are an ATS System.

Compare this resume against the following Job Description.

Resume:

{resume_text}

Job Description:

{job_description}

Return ONLY valid JSON.

{{
    "match_score":90,

    "matched_skills":[

    ],

    "missing_skills":[

    ],

    "missing_keywords":[

    ],

    "strengths":[

    ],

    "recommendations":[

    ]
}}

Return JSON only.
"""