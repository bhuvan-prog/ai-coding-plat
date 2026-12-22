import os
from openai import OpenAI


def provider_token():
    if os.getenv("OPENROUTER_API_KEY"):
        return os.environ["OPENROUTER_API_KEY"]
    if os.getenv("SANDBOX_SNAPSHOT"):
        from vercel.oidc import get_vercel_oidc_token_sync
        return get_vercel_oidc_token_sync()
    return "disabled"


client = OpenAI(
    api_key=provider_token, timeout=25, max_retries=1,
    base_url="https://openrouter.ai/api/v1" if os.getenv("OPENROUTER_API_KEY")
    else "https://ai-gateway.vercel.sh/v1"
)
