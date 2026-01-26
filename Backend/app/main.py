from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException  # add BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from typing import Optional
import httpx
from datetime import datetime
from postgrest.exceptions import APIError as PostgrestAPIError

# Configurar logging
setup_logging()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc",
)

# Configurar CORS
if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.include_router(api_router, prefix=settings.API_V1_STR)


@app.exception_handler(PostgrestAPIError)
async def postgrest_api_error_handler(request, exc: PostgrestAPIError):
    payload = exc.args[0] if exc.args and isinstance(exc.args[0], dict) else {"message": str(exc)}
    message = payload.get("message") if isinstance(payload, dict) else str(payload)
    code = payload.get("code") if isinstance(payload, dict) else None
    return JSONResponse(
        status_code=400,
        content={"detail": message, "code": code, "supabase": payload},
    )

# import the lesson generator and request model
from app.rag.CreateLessonAI import CreateLessonAI, LessonRequest

# helper to normalize N8N responses so frontend can read data.plano_aula
def _normalize_n8n_response(raw: dict) -> dict:
    """
    Produces a stable shape that always includes `plano_aula`
    and preserves the full raw response for debugging.
    """
    if not isinstance(raw, dict):
        return {"plano_aula": None, "raw": raw}

    data = raw.get("data")
    plano = None

    # Common shapes returned by N8N
    if isinstance(data, dict) and "plano_aula" in data:
        plano = data.get("plano_aula")
    elif "plano_aula" in raw:
        plano = raw.get("plano_aula")
    elif isinstance(data, dict):
        # Fallback keys sometimes used by different flows
        plano = data.get("result") or data.get("lesson_plan") or data.get("plano")

    return {"plano_aula": plano, "raw": raw}


@app.get("/")
def root():
    return {
        "message": "Welcome to Assistente Educacional API",
        "docs": f"{settings.API_V1_STR}/docs",
    }
