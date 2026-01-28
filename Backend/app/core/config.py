import os
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Assistente Educacional API"
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"

    SECRET_KEY: str = os.getenv("SECRET_KEY", "")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:8000",
        "http://localhost:5173",
        "https://assistente-educacional.vercel.app",
        "https://assistente-educacional-felipe-silva7s-projects.vercel.app", # Adicionando variações comuns da Vercel
    ]

    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
    SUPABASE_KEY: str = os.getenv("SUPABASE_KEY", "")
    SUPABASE_SERVICE_ROLE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

    N8N_LESSON_WEBHOOK: str = os.getenv("N8N_LESSON_WEBHOOK", "https://brennovic08.app.n8n.cloud/webhook/11d239d1-88ab-47d7-af7c-316f4e863405")
    N8N_SLIDES_WEBHOOK: str = os.getenv("N8N_SLIDES_WEBHOOK", "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide")
    N8N_EVALUATION_WEBHOOK: str = os.getenv("N8N_EVALUATION_WEBHOOK", "https://planoaula.app.n8n.cloud/webhook/evaluation-activity")
    N8N_TIMEOUT: int = 600

    model_config = SettingsConfigDict(
        env_file=".env", case_sensitive=True, extra="ignore"
    )


settings = Settings()
