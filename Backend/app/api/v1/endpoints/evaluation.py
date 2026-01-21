from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from typing import Literal, Optional
from datetime import datetime
from app.rag.EvaluationActivityCreator import generate_activity_pdf

router = APIRouter()

class EvaluationActivityRequest(BaseModel):
    title: str
    class_: str = Field(alias="class")  # usar alias para evitar palavra reservada
    type: Literal["homework", "exam", "project", "review"]
    dueDate: str
    description: Optional[str] = ""

    class Config:
        allow_population_by_field_name = True


def _safe_filename(title: str) -> str:
    base = title.strip() or "atividade"
    safe = "".join(ch for ch in base if ch.isalnum() or ch in (" ", "-", "_"))
    return safe or "atividade"


@router.post("/evaluation/generate-pdf")
def generate_pdf(body: EvaluationActivityRequest):
    payload = {
        "title": body.title,
        "class": body.class_,
        "type": body.type,
        "dueDate": body.dueDate,
        "description": body.description or "",
    }

    pdf_io = generate_activity_pdf(payload)

    date_str = datetime.now().strftime("%Y%m%d")
    filename = f"{_safe_filename(body.title)}-{date_str}.pdf"

    headers = {"Content-Disposition": f'attachment; filename="{filename}"'}
    return StreamingResponse(pdf_io, media_type="application/pdf", headers=headers)