from typing import Any, Optional
from uuid import UUID

from fastapi import APIRouter, Depends

from app.api.deps import get_current_user, get_dashboard_service
from app.domain.schemas import DashboardOverview, UserPublic
from app.services.dashboard_service import DashboardService

router = APIRouter()


@router.get("/overview", response_model=DashboardOverview)
async def get_dashboard_overview(
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: DashboardService = Depends(get_dashboard_service),
) -> Any:
    """
    Get dashboard overview data (stats, top classes, recent activities) in a single optimized request.
    """
    return await service.get_overview(
        user_id=current_user.id, school_profile_id=school_profile_id
    )
