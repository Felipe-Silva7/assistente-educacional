from fastapi import APIRouter, HTTPException, BackgroundTasks
from app.domain.schemas import GenerateLessonRequest, GenerateSlidesRequest
from app.rag.CreateLessonAI import CreateLessonAI, LessonRequest
from app.rag.CreateSlidesAI import CreateSlidesAI, SlidesRequest
from datetime import datetime

router = APIRouter()

# Helper para normalizar respostas N8N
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


@router.post("/generate-lesson")
async def generate_lesson_endpoint(body: GenerateLessonRequest, background_tasks: BackgroundTasks):
    """
    Gera um plano de aula usando IA via N8N
    """
    try:
        generator = CreateLessonAI()
        lesson_req = LessonRequest(**body.dict())

        # Geração síncrona para o frontend receber plano_aula
        result = generator.generate_lesson(lesson_req)
        normalized = _normalize_n8n_response(result)

        return {
            "success": True,
            "data": normalized,
            "metadata": {"timestamp": datetime.utcnow().isoformat() + "Z"}
        }
    except TimeoutError as e:
        raise HTTPException(status_code=504, detail=str(e))
    except ConnectionError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/generate-slides")
async def generate_slides_endpoint(body: GenerateSlidesRequest, background_tasks: BackgroundTasks):
    """
    Gera apresentação de slides usando IA via N8N
    """
    try:
        generator = CreateSlidesAI()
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
            "data": normalized,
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
