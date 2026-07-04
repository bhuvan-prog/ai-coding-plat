import os
from openai import OpenAI

_key = os.getenv("OPENROUTER_API_KEY") or os.getenv("OPENAI_API_KEY")

client = OpenAI(
    api_key=_key,
    base_url="https://openrouter.ai/api/v1"
)
