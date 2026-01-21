from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from typing import Literal, Optional
from datetime import datetime

from app.rag.EvaluationActivityCreator import (
    EvaluationActivityCreator,
    EvaluationActivityRequest as RagEvaluationRequest
)

router = APIRouter()


class EvaluationPDFRequest(BaseModel):
    title: str
    class_: str = Field(alias="class")
    type: Literal["homework", "exam", "project", "review"]
    dueDate: str
    description: Optional[str] = ""

    class Config:
        allow_population_by_field_name = True


def _safe_filename(title: str) -> str:
    base = title.strip() or "atividade"
    return "".join(ch for ch in base if ch.isalnum() or ch in (" ", "-", "_")) or "atividade"


@router.post("/evaluation/generate-pdf")
async def generate_pdf(body: EvaluationPDFRequest):
    generator = EvaluationActivityCreator()

    rag_request = RagEvaluationRequest(
        title=body.title,
        class_name=body.class_,
        type=body.type,
        due_date=body.dueDate,
        description=body.description or ""
    )

    pdf_io = await generator.generate_activity_async(rag_request)

    date_str = datetime.now().strftime("%Y%m%d")
    filename = f"{_safe_filename(body.title)}-{date_str}.pdf"

    headers = {
        "Content-Disposition": f'attachment; filename="{filename}"'
    }

    return StreamingResponse(
        pdf_io,
        media_type="application/pdf",
        headers=headers
    )
