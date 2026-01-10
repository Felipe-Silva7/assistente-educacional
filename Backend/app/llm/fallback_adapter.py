from __future__ import annotations

from app.llm.base import LLM


class FallbackAdapter(LLM):
    def __init__(self, primary: LLM, secondary: LLM) -> None:
        self.primary = primary
        self.secondary = secondary

    async def generate(self, prompt: str) -> str:
        try:
            return await self.primary.generate(prompt)
        except Exception:
            return await self.secondary.generate(prompt)
