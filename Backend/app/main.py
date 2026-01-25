from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException, BackgroundTasks  # <-- add BackgroundTasks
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


# 1. IMPORTE O MÓDULO DE GERAÇÃO DE SLIDES (você vai criar este arquivo)
from app.rag.CreateSlidesAI import CreateSlidesAI, SlidesRequest  # <-- novo import

# 2. MODELO DE REQUEST PARA SLIDES
class GenerateSlidesRequest(BaseModel):
    title: str
    subject: str
    topic: str
    audience: str = "Estudantes"
    slide_style: str = Field(default="educational", alias="slideStyle")
    color_scheme: str = Field(default="blue", alias="colorScheme")
    slide_count: str = Field(default="15", alias="slideCount")
    include_images: bool = Field(default=True, alias="includeImages")
    include_diagrams: bool = Field(default=True, alias="includeDiagrams")
    include_examples: bool = Field(default=True, alias="includeExamples")
    include_summary: bool = Field(default=True, alias="includeSummary")
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")

    class Config:
        allow_population_by_field_name = True

# 3. HELPER PARA NORMALIZAR RESPOSTA N8N (slides)
def _normalize_slides_response(raw: dict) -> dict:
    """
    Normaliza a resposta do N8N para sempre incluir 'apresentacao'
    """
    if not isinstance(raw, dict):
        return {"apresentacao": None, "raw": raw}

    data = raw.get("data")
    apresentacao = None

    # Formatos comuns retornados pelo N8N
    if isinstance(data, dict) and "apresentacao" in data:
        apresentacao = data.get("apresentacao")
    elif "apresentacao" in raw:
        apresentacao = raw.get("apresentacao")
    elif isinstance(data, dict):
        # Fallbacks
        apresentacao = data.get("result") or data.get("slides") or data.get("presentation")

    return {"apresentacao": apresentacao, "raw": raw}

# 4. ENDPOINT PARA GERAR SLIDES
@app.post("/generate-slides")
async def generate_slides_endpoint(body: GenerateSlidesRequest, background_tasks: BackgroundTasks):
    """
    Gera apresentação de slides usando IA
    
    - **title**: Título da apresentação
    - **subject**: Matéria/Área (ex: Matemática, Português)
    - **topic**: Tópico principal (ex: Equações de 1º grau)
    - **audience**: Público-alvo (Estudantes, Professores, etc)
    - **slideStyle**: Estilo visual (modern, minimal, corporate, educational, creative)
    - **colorScheme**: Esquema de cores (blue, green, purple, red, dark)
    - **slideCount**: Quantidade de slides (10-30)
    - **includeImages**: Incluir sugestões de imagens
    - **includeDiagrams**: Incluir diagramas
    - **includeExamples**: Incluir exemplos práticos
    - **includeSummary**: Incluir slide de resumo final
    - **customInstructions**: Instruções personalizadas opcionais
    """
    try:
        generator = CreateSlidesAI()  # usa webhook_url padrão
        slides_req = SlidesRequest(**body.dict())

        # Geração síncrona para o frontend receber apresentacao
        result = generator.generate_slides(slides_req)
        normalized = _normalize_slides_response(result)

        # Validação básica
        if not normalized.get("apresentacao"):
            raise HTTPException(
                status_code=500, 
                detail="N8N não retornou estrutura de apresentação válida"
            )

        return {
            "success": True,
            "data": normalized,  # sempre inclui 'apresentacao'
            "metadata": {
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "slide_count": len(normalized["apresentacao"].get("slides", [])),
                "style": body.slide_style,
                "color_scheme": body.color_scheme
            }
        }
    except TimeoutError as e:
        raise HTTPException(status_code=504, detail=f"Timeout ao gerar slides: {str(e)}")
    except ConnectionError as e:
        raise HTTPException(status_code=503, detail=f"Erro de conexão com N8N: {str(e)}")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)}")


@app.get("/")
def root():
    return {
        "message": "Welcome to Assistente Educacional API",
        "docs": f"{settings.API_V1_STR}/docs",
    }
