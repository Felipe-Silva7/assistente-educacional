from typing import Any, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_user, get_enrollment_service
from app.core.cache import invalidate_entity_cache
from app.domain.schemas import (
    Enrollment,
    EnrollmentCreate,
    EnrollmentUpdate,
    UserPublic,
)
from app.services.crud_service import CrudService

router = APIRouter()


@router.get("/", response_model=List[Enrollment])
async def read_enrollments(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post(
    "/",
    response_model=Enrollment,
    status_code=status.HTTP_201_CREATED,
)
async def create_enrollment(
    item_in: EnrollmentCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    result = await service.create(item_in.model_copy(update={"user_id": current_user.id}))
    await invalidate_entity_cache("enrollments", str(current_user.id))
    return result


@router.get("/{id}", response_model=Enrollment)
async def read_enrollment(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return item


@router.put("/{id}", response_model=Enrollment)
async def update_enrollment(
    id: UUID,
    item_in: EnrollmentUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    await invalidate_entity_cache("enrollments", str(current_user.id))
    return item


@router.delete("/{id}", response_model=bool)
async def delete_enrollment(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    await invalidate_entity_cache("enrollments", str(current_user.id))
    return success
