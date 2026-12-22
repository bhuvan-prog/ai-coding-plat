"""Transparent practice tools for provider outages. No generated responses."""
import ast
import re


def coaching(action, data):
    code = str(data.get("code", ""))
    problem = str(data.get("problem", "")).lower()
    loops = len(re.findall(r"\b(?:for|while)\b", code))
    lines = len(code.splitlines())
    note = "Practice mode · static checks only. AI is unavailable.\n\n"
    hint = "Trace one small input by hand. Write the expected output before choosing a data structure."
    for term, advice in [
        ("distinct", "Consider which collection keeps only unique values. Try input with repeated elements."),
        ("reverse", "Start at the last character and work backwards. Preserve internal spaces."),
        ("sum", "Parse each input token as an integer before adding. Include a negative number in your test.")
    ]:
        if term in problem:
            hint = advice
            break
    debug = "Compare your output with the expected text, including spaces and newlines."
    if code.strip() and not re.search(r"[{};]|#include", code):
        try:
            ast.parse(code)
            debug = "Python syntax check passed. " + debug
        except SyntaxError as exc:
            debug = f"If this is Python, check line {exc.lineno} for {exc.msg}."
    checks = "Check whether repeated lookups can use a set or dictionary." if loops > 1 else "Avoid building temporary collections when you only need a running total."
    actions = {
        "hint": ("hint", hint),
        "review": ("review", debug + " " + checks),
        "debug": ("debug", debug),
        "explain": ("explanation", f"Found {lines} lines and {loops} loop keywords. " +
                    ("Trace the loop variable through the first two iterations." if loops else "Trace the variables from input to output.")),
        "complexity": ("analysis", f"Found {loops} loop keywords. Count sequential passes separately and multiply nested bounds. Check library calls and recursion before assigning a complexity."),
        "optimize": ("optimization", checks + " Compare execution times on the same input.")
    }
    key, value = actions[action]
    return {"success": True, "practice": True, key: note + value}


def interview(action, data):
    if action == "generate":
        role = str(data.get("role", "engineer"))[:80]
        questions = [
            f"As a {role}, how would you investigate a slow request?",
            "How would you count unique values in a stream with limited memory?",
            "Walk through a bug you fixed. How did you verify the fix?",
            "How do you prevent two requests from awarding the same points twice?",
            "When would you choose a queue over a synchronous operation?"
        ]
        return dict(success=True, practice=True, questions=[dict(type="Practice", question=q) for q in questions])
    answer = str(data.get("answer", "")).lower()
    checks = [
        (len(answer.split()) >= 25, "Explain your approach in a little more detail."),
        (any(w in answer for w in ("example", "such as", "e.g.")), "Give an example."),
        (any(w in answer for w in ("because", "trade", "however", "cost")), "Discuss a trade-off or reason."),
        (any(w in answer for w in ("test", "verify", "measure")), "Explain how to verify the result.")
    ]
    advice = " ".join(text for passed, text in checks if not passed)
    feedback = "Practice checklist · AI unavailable. Technical correctness was not graded.\n"
    return dict(success=True, practice=True, evaluation={"raw": feedback + (advice or "You covered detail, examples, reasoning and verification.")})


def resume(text, job=None):
    terms = ["Python", "Java", "JavaScript", "C++", "React", "Node.js", "SQL", "Docker",
             "Git", "AWS", "Linux", "TypeScript", "Excel", "Flask", "Kubernetes", "Go"]
    def present(source):
        return {t for t in terms if re.search(r"(?<!\w)" + re.escape(t) + r"(?!\w)", source, re.I)}
    skills = present(text)
    if job:
        needed = present(job)
        return dict(practice=True, matched_skills=sorted(needed & skills),
                    missing_skills=sorted(needed - skills),
                    match_score=round(100 * len(needed & skills) / len(needed)) if needed else None)
    checks = {
        "Contact email": r"\S+@\S+\.\S+",
        "Experience": r"experience|employment|internship",
        "Education": r"education|degree|university",
        "Skills": r"skills|technologies",
        "Projects": r"projects?|portfolio",
    }
    found = [k for k, pattern in checks.items() if re.search(pattern, text, re.I)]
    return dict(practice=True, ats_score=20*len(found), skills=sorted(skills), missing_skills=[],
                summary="AI unavailable. This checklist gives 20 points per detected section, not an employer ATS prediction.",
                strengths=found, improvements=["Check section: "+k for k in checks if k not in found])
