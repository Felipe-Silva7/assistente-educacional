from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
import httpx
from datetime import datetime
import asyncio  # NEW: schedule background task without blocking response
import uuid     # NEW: unique requestId to correlate background processing

router = APIRouter()

class LessonRequest(BaseModel):
    title: str = Field(..., description="Título da aula")
    subject: str = Field(..., description="Disciplina/Matéria")
    grade: str = Field(..., description="Série/Turma")
    topic: str = Field(..., description="Tópico principal")
    objectives: Optional[str] = Field(None, description="Objetivos")
    lessonType: str = Field(default="hybrid")
    duration: str = Field(default="60")
    difficulty: str = Field(default="intermediate")
    studentsCount: int = Field(default=30)
    includeActivities: bool = Field(default=True)
    includeMaterials: bool = Field(default=True)
    includeAssessment: bool = Field(default=True)
    customInstructions: Optional[str] = Field(None)


@router.post("/generate-lesson")
async def generate_lesson(lesson_request: LessonRequest, fast: bool = False):
    """Gera um plano de aula via N8N"""
    
    n8n_webhook_url = "http://localhost:5678/webhook-test/11d239d1-88ab-47d7-af7c-316f4e863405"
    
    # NEW: generate a requestId to return immediately in fast mode
    request_id = str(uuid.uuid4())
    
    payload = {
        "titulo": lesson_request.title,
        "disciplina": lesson_request.subject,
        "serie": lesson_request.grade,
        "tema": lesson_request.topic,
        "duracao": f"{lesson_request.duration} minutos",
        "objetivo": lesson_request.objectives or "",
        "tipo_aula": lesson_request.lessonType,
        "nivel_dificuldade": lesson_request.difficulty,
        "quantidade_alunos": lesson_request.studentsCount,
        "incluir_atividades": lesson_request.includeActivities,
        "incluir_materiais": lesson_request.includeMaterials,  # fixed attribute name
        "incluir_avaliacao": lesson_request.includeAssessment,
        "instrucoes_personalizadas": lesson_request.customInstructions or "",
        "data_solicitacao": datetime.now().isoformat(),
        "origem": "fastapi",
        "timestamp": int(datetime.now().timestamp() * 1000),
        "request_id": request_id  # NEW: useful to correlate async processing
    }
    
    # NEW: return immediately and process N8N in background (no long UI progress needed)
    if fast:
        asyncio.create_task(_post_to_n8n(payload, n8n_webhook_url))
        return {
            "success": True,
            "accepted": True,
            "requestId": request_id,
            "metadata": {"timestamp": datetime.now().isoformat()}
        }
    
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(n8n_webhook_url, json=payload)
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.text)
        
        return {
            "success": True,
            "data": response.json(),
            "metadata": {"timestamp": datetime.now().isoformat()}
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


async def _post_to_n8n(payload: dict, url: str):  # NEW: helper to post in background
    async with httpx.AsyncClient(timeout=120.0) as client:
        await client.post(url, json=payload)