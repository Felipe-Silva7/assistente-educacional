from typing import Any

from app.api.deps import get_user_service
from app.domain.schemas import UserCreate, UserPublic
from app.services.users_service import UsersService
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter()


@router.post("/", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_in: UserCreate,
    service: UsersService = Depends(get_user_service),
) -> Any:
    try:
        return await service.create_first_user(user_in)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )
