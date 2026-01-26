from typing import Any, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_user, get_school_profile_service
from app.domain.schemas import (
    SchoolProfile,
    SchoolProfileCreate,
    SchoolProfileUpdate,
    UserPublic,
)
from app.services.crud_service import CrudService

router = APIRouter()


@router.get("/", response_model=List[SchoolProfile])
async def read_school_profiles(
    skip: int = 0,
    limit: int = 100,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    return await service.repository.get_all_owned(current_user.id, skip=skip, limit=limit)


@router.post("/", response_model=SchoolProfile, status_code=status.HTTP_201_CREATED)
async def create_school_profile(
    item_in: SchoolProfileCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/{id}", response_model=SchoolProfile)
async def read_school_profile(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="School profile not found")
    return item


@router.put("/{id}", response_model=SchoolProfile)
async def update_school_profile(
    id: UUID,
    item_in: SchoolProfileUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="School profile not found")
    return item


@router.delete("/{id}", response_model=bool)
async def delete_school_profile(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="School profile not found")
    return success
