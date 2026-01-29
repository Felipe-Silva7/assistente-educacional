from fastapi import APIRouter, HTTPException, BackgroundTasks
from app.domain.schemas import GenerateLessonRequest, GenerateSlidesRequest
from app.services.generation_service import GenerationService
from datetime import datetime, timezone

router = APIRouter()
generation_service = GenerationService()

@router.post("/generate-lesson")
async def generate_lesson_endpoint(body: GenerateLessonRequest, background_tasks: BackgroundTasks):
    """
    Generates a lesson plan using AI via N8N
    """
    try:
        # Service now returns normalized data
        result = await generation_service.generate_lesson(body)

        return {
            "success": True,
            "data": result,
            "metadata": {"timestamp": datetime.now(timezone.utc).isoformat()}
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
    Generates slide presentation using AI via N8N
    """
    try:
        result = await generation_service.generate_slides(body)

        # Basic validation
        if not result.get("apresentacao"):
            raise HTTPException(
                status_code=500,
                detail="N8N não retornou estrutura de apresentação válida"
            )

        return {
            "success": True,
            "data": result,
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "slide_count": len(result["apresentacao"].get("slides", [])),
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
