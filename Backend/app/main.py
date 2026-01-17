from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException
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


@app.get("/")
def root():
    return {
        "message": "Welcome to Assistente Educacional API",
        "docs": f"{settings.API_V1_STR}/docs",
    }


# ===== ENDPOINT DIRETO NO MAIN.PY =====

class LessonRequest(BaseModel):
    title: str
    subject: str
    grade: str
    topic: str
    objectives: Optional[str] = None
    lessonType: str = "hybrid"
    duration: str = "60"
    difficulty: str = "intermediate"
    studentsCount: int = 30
    includeActivities: bool = True
    includeMaterials: bool = True
    includeAssessment: bool = True
    customInstructions: Optional[str] = None


@app.post("/generate-lesson")
async def generate_lesson(lesson_request: LessonRequest):
    """Gera um plano de aula via N8N"""
    
    n8n_webhook_url = "http://localhost:5678/webhook-test/11d239d1-88ab-47d7-af7c-316f4e863405"
    
    payload = {
        "titulo": lesson_request.title or f"Aula sobre {lesson_request.topic}",
        "disciplina": lesson_request.subject,
        "serie": lesson_request.grade,
        "tema": lesson_request.topic,
        "duracao": f"{lesson_request.duration} minutos",
        "objetivo": lesson_request.objectives or "",
        "tipo_aula": lesson_request.lessonType,
        "nivel_dificuldade": lesson_request.difficulty,
        "quantidade_alunos": lesson_request.studentsCount,
        "incluir_atividades": lesson_request.includeActivities,
        "incluir_materiais": lesson_request.includeMaterials,
        "incluir_avaliacao": lesson_request.includeAssessment,
        "instrucoes_personalizadas": lesson_request.customInstructions or "",
        "data_solicitacao": datetime.now().isoformat(),
        "origem": "fastapi-main",
        "timestamp": int(datetime.now().timestamp() * 1000)
    }
    
    print(f"📤 Enviando para N8N: {n8n_webhook_url}")
    print(f"📦 Payload: {payload}")
    
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(
                n8n_webhook_url,
                json=payload,
                headers={"Content-Type": "application/json"}
            )
        
        print(f"📨 Status do N8N: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ Erro no N8N: {response.text}")
            raise HTTPException(
                status_code=response.status_code,
                detail=f"Erro no N8N: {response.text}"
            )
        
        result = response.json()
        print(f"✅ Resposta do N8N recebida")
        
        return {
            "success": True,
            "data": result,
            "metadata": {
                "n8n_status": response.status_code,
                "timestamp": datetime.now().isoformat()
            }
        }
        
    except httpx.TimeoutException:
        print("⏱️ Timeout no N8N")
        raise HTTPException(status_code=504, detail="Timeout ao conectar com N8N")
    except httpx.ConnectError as e:
        print(f"🔌 Erro de conexão: {e}")
        raise HTTPException(status_code=503, detail="Não foi possível conectar ao N8N")
    except Exception as e:
        print(f"💥 Erro: {e}")
        raise HTTPException(status_code=500, detail=str(e))
