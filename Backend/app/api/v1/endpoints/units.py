from typing import Any, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_user, get_unit_service
from app.domain.schemas import (
    Unit,
    UnitCreate,
    UnitUpdate,
    UserPublic,
)
from app.services.crud_service import CrudService

router = APIRouter()


@router.get("/", response_model=List[Unit])
async def read_units(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/", response_model=Unit, status_code=status.HTTP_201_CREATED)
async def create_unit(
    item_in: UnitCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/{id}", response_model=Unit)
async def read_unit(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.put("/{id}", response_model=Unit)
async def update_unit(
    id: UUID,
    item_in: UnitUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.delete("/{id}", response_model=bool)
async def delete_unit(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Unit not found")
    return success
