from typing import Any, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_user, get_report_service, get_analytics_service
from app.domain.schemas import (
    Report,
    ReportCreate,
    ReportUpdate,
    UserPublic,
    AnalyticsReport,
)
from app.services.crud_service import CrudService
from app.services.analytics_service import AnalyticsService

router = APIRouter()


@router.get("/analytics", response_model=AnalyticsReport)
async def get_analytics_report(
    school_profile_id: Optional[UUID] = None,
    class_id: Optional[UUID] = None,
    time_range: str = "month",
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    min_score: Optional[float] = None,
    status: Optional[str] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: AnalyticsService = Depends(get_analytics_service),
) -> Any:
    """
    Get detailed analytics report for a school profile or specific class.
    """
    return await service.get_analytics_report(
        user_id=current_user.id,
        school_profile_id=school_profile_id,
        class_id=class_id,
        time_range=time_range,
        start_date=start_date,
        end_date=end_date,
        min_score=min_score,
        status=status
    )


@router.get("/", response_model=List[Report])
async def read_reports(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/", response_model=Report, status_code=status.HTTP_201_CREATED)
async def create_report(
    item_in: ReportCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/{id}", response_model=Report)
async def read_report(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.put("/{id}", response_model=Report)
async def update_report(
    id: UUID,
    item_in: ReportUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.delete("/{id}", response_model=bool)
async def delete_report(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Report not found")
    return success
