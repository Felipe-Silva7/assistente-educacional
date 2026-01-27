from typing import Any, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_activity_grade_service, get_current_user
from app.core.cache import invalidate_entity_cache
from app.domain.schemas import (
    ActivityGrade,
    ActivityGradeCreate,
    ActivityGradeUpdate,
    UserPublic,
)
from app.services.crud_service import CrudService

router = APIRouter()


@router.get("/", response_model=List[ActivityGrade])
async def read_activity_grades(
    skip: int = 0,
    limit: int = 100,
    activity_id: Optional[UUID] = None,
    student_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    if activity_id:
        return await service.repository.get_by_activity(activity_id, current_user.id)
    if student_id:
        return await service.repository.get_by_student(student_id, current_user.id)

    return await service.repository.get_all_owned(current_user.id, skip=skip, limit=limit)


@router.post("/", response_model=ActivityGrade, status_code=status.HTTP_201_CREATED)
async def create_activity_grade(
    item_in: ActivityGradeCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    result = await service.create(item_in.model_copy(update={"user_id": current_user.id}))
    await invalidate_entity_cache("activity_grades", str(current_user.id))
    return result


@router.get("/{id}", response_model=ActivityGrade)
async def read_activity_grade(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    return item


@router.put("/{id}", response_model=ActivityGrade)
async def update_activity_grade(
    id: UUID,
    item_in: ActivityGradeUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    await invalidate_entity_cache("activity_grades", str(current_user.id))
    return item


@router.delete("/{id}", response_model=bool)
async def delete_activity_grade(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    await invalidate_entity_cache("activity_grades", str(current_user.id))
    return success
