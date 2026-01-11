from fastapi import APIRouter, status
from pydantic import BaseModel

router = APIRouter()


class HealthCheck(BaseModel):
    status: str = "ok"
    version: str = "0.1.0"


@router.get("/health", response_model=HealthCheck, status_code=status.HTTP_200_OK)
def health_check():
    """
    Verifica se a API está online.
    """
    return HealthCheck(status="ok", version="0.1.0")
