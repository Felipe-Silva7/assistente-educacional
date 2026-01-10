from __future__ import annotations

from app.llm.base import LLM


class OpenAIAdapter(LLM):
    async def generate(self, prompt: str) -> str:
        raise NotImplementedError
