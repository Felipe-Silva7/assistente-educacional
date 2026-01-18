from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException, BackgroundTasks  # <-- add BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import httpx
from datetime import datetime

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

# ADD: import the lesson generator and request model
from app.rag.CreateLessonAI import CreateLessonAI, LessonRequest  # <-- new import

# ADD: helper to normalize N8N responses so frontend can read data.plano_aula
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

# ADD: request body model matching your generator's dataclass
class GenerateLessonRequest(BaseModel):  # <-- new model
    title: str
    subject: str
    grade: str
    topic: str
    duration: str = "60"
    objectives: Optional[str] = None
    lesson_type: str = Field(default="hybrid", alias="lessonType")            # <-- accept camelCase
    difficulty: str = "intermediate"
    students_count: int = Field(default=30, alias="studentsCount")            # <-- accept camelCase
    include_activities: bool = Field(default=True, alias="includeActivities") # <-- accept camelCase
    include_materials: bool = Field(default=True, alias="includeMaterials")   # <-- accept camelCase
    include_assessment: bool = Field(default=True, alias="includeAssessment") # <-- accept camelCase
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")  # <-- accept camelCase

    class Config:  # <-- allow both field names and aliases
        allow_population_by_field_name = True

# ADD: compatibility route for the frontend call
# CHANGE: make the endpoint synchronous and return normalized data with `plano_aula`
@app.post("/generate-lesson")  # <-- new endpoint
async def generate_lesson_endpoint(body: GenerateLessonRequest, background_tasks: BackgroundTasks):
    try:
        generator = CreateLessonAI()  # uses default webhook_url
        lesson_req = LessonRequest(**body.dict())  # <-- populated with alias-mapped fields

        # Synchronous generation so the frontend receives `data.plano_aula`
        result = generator.generate_lesson(lesson_req)
        normalized = _normalize_n8n_response(result)

        return {
            "success": True,
            "data": normalized,  # <-- always includes `plano_aula`
            "metadata": {"timestamp": datetime.utcnow().isoformat() + "Z"}
        }
    except TimeoutError as e:
        raise HTTPException(status_code=504, detail=str(e))
    except ConnectionError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
def root():
    return {
        "message": "Welcome to Assistente Educacional API",
        "docs": f"{settings.API_V1_STR}/docs",
    }
