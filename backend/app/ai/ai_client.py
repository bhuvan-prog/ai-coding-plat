import os
from openai import OpenAI

_key = os.getenv("OPENROUTER_API_KEY") or "disabled"

client = OpenAI(
    api_key=_key, timeout=25, max_retries=1,
    base_url="https://openrouter.ai/api/v1"
)
