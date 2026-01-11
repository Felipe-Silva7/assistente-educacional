from __future__ import annotations


def build_prompt(context: str, question: str) -> str:
    return f"Contexto:\\n{context}\\n\\nPergunta:\\n{question}\\n"
