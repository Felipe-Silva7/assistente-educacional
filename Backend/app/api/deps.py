from typing import Optional
from uuid import UUID

from anyio import to_thread
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from supabase import Client

from app.core.config import settings
from app.core.cache import user_cache
from app.db.repositories import (
    ActivityGradesRepository,
    SupabaseActivityRepository,
    SupabaseClassRepository,
    SupabaseDisciplineRepository,
    SupabaseEnrollmentRepository,
    SupabaseMaterialRepository,
    SupabaseReportRepository,
    SupabaseStudentRepository,
    SupabaseUnitMaterialRepository,
    SupabaseUnitRepository,
    SupabaseSchoolProfileRepository,
)
from app.db.session import (
    get_supabase_client,
    get_supabase_service_client,
    get_supabase_user_client,
)
from app.domain.schemas import UserPublic
from app.services.crud_service import CrudService
from app.services.materials_service import MaterialsService
from app.services.dashboard_service import DashboardService
from app.services.analytics_service import AnalyticsService

reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/login/access-token"
)


def get_supabase_anon() -> Client:
    return get_supabase_client()


def get_supabase_service() -> Client:
    return get_supabase_service_client()

def get_supabase_service_optional() -> Optional[Client]:
    try:
        return get_supabase_service_client()
    except Exception:
        return None


def get_supabase_user(token: str = Depends(reusable_oauth2)) -> Client:
    return get_supabase_user_client(token)


async def get_current_user(
    token: str = Depends(reusable_oauth2),
    anon_client: Client = Depends(get_supabase_anon),
) -> UserPublic:
    # 1. Check Cache
    cached_user = await user_cache.get(f"token:{token}")
    if cached_user:
        return cached_user

    # 2. Verify Token with Supabase Auth (Optimized Global Client)
    def _get_user():
        return anon_client.auth.get_user(jwt=token)

    try:
        user_resp = await to_thread.run_sync(_get_user)
    except Exception:
        # Check if it is an auth error or connection error
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
        )

    if not user_resp or not getattr(user_resp, "user", None):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
        )

    supa_user = user_resp.user
    try:
        user_id = UUID(str(supa_user.id))
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid user ID format",
        )

    # 3. Fetch User Profile
    # Note: We still create a user-scoped client here to query the 'users' table securely
    # Optimization: We could potentially cache the profile query separately or use service role if logic permits,
    # but strictly following RLS means we should use user context.
    
    # However, since we are just reading the user's OWN profile, we can cache the Final Result
    # heavily to avoid this path 99% of the time.
    
    user_client = get_supabase_user_client(token)

    def _get_profile():
        return (
            user_client.table("users")
            .select("*")
            .eq("id", str(user_id))
            .limit(1)
            .execute()
        )

    try:
        profile_resp = await to_thread.run_sync(_get_profile)
    except Exception:
        profile_resp = None
        
    rows = getattr(profile_resp, "data", None) or []
    
    if rows:
        user_public = UserPublic.model_validate(rows[0])
    else:
        email = getattr(supa_user, "email", None)
        if not email:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="User has no email",
            )
        user_public = UserPublic(id=user_id, email=email)
    
    # 4. Cache Result (60s TTL)
    await user_cache.set(f"token:{token}", user_public)
    
    return user_public


def get_material_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseMaterialRepository:
    return SupabaseMaterialRepository(client)


def get_material_service(
    repo: SupabaseMaterialRepository = Depends(get_material_repository),
) -> MaterialsService:
    return MaterialsService(repo)


def get_discipline_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseDisciplineRepository:
    return SupabaseDisciplineRepository(client)


def get_discipline_service(
    repo: SupabaseDisciplineRepository = Depends(get_discipline_repository),
) -> CrudService:
    return CrudService(repo)


def get_unit_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseUnitRepository:
    return SupabaseUnitRepository(client)


def get_unit_service(
    repo: SupabaseUnitRepository = Depends(get_unit_repository),
) -> CrudService:
    return CrudService(repo)


def get_unit_material_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseUnitMaterialRepository:
    return SupabaseUnitMaterialRepository(client)


def get_unit_material_service(
    repo: SupabaseUnitMaterialRepository = Depends(get_unit_material_repository),
) -> CrudService:
    return CrudService(repo)


def get_class_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseClassRepository:
    return SupabaseClassRepository(client)


def get_class_service(
    repo: SupabaseClassRepository = Depends(get_class_repository),
) -> CrudService:
    return CrudService(repo)


def get_student_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseStudentRepository:
    return SupabaseStudentRepository(client)


def get_student_service(
    repo: SupabaseStudentRepository = Depends(get_student_repository),
) -> CrudService:
    return CrudService(repo)


def get_enrollment_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseEnrollmentRepository:
    return SupabaseEnrollmentRepository(client)


def get_enrollment_service(
    repo: SupabaseEnrollmentRepository = Depends(get_enrollment_repository),
) -> CrudService:
    return CrudService(repo)


def get_report_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseReportRepository:
    return SupabaseReportRepository(client)


def get_report_service(
    repo: SupabaseReportRepository = Depends(get_report_repository),
) -> CrudService:
    return CrudService(repo)


def get_activity_repository(
    client: Client = Depends(get_supabase_user),
) -> SupabaseActivityRepository:
    return SupabaseActivityRepository(client)


def get_activity_service(
    repo: SupabaseActivityRepository = Depends(get_activity_repository),
) -> CrudService:
    return CrudService(repo)


def get_activity_grade_repository(
    client: Client = Depends(get_supabase_user),
) -> ActivityGradesRepository:
    return ActivityGradesRepository(client)


def get_activity_grade_service(
    repo: ActivityGradesRepository = Depends(get_activity_grade_repository),
) -> CrudService:
    return CrudService(repo)


def get_school_profile_repository(
    client: Client = Depends(get_supabase_user),
    service_client: Optional[Client] = Depends(get_supabase_service_optional),
) -> SupabaseSchoolProfileRepository:
    return SupabaseSchoolProfileRepository(service_client or client)


def get_school_profile_service(
    repo: SupabaseSchoolProfileRepository = Depends(get_school_profile_repository),
) -> CrudService:
    return CrudService(repo)


def get_analytics_service(
    class_repo: SupabaseClassRepository = Depends(get_class_repository),
    student_repo: SupabaseStudentRepository = Depends(get_student_repository),
    activity_repo: SupabaseActivityRepository = Depends(get_activity_repository),
    enrollment_repo: SupabaseEnrollmentRepository = Depends(get_enrollment_repository),
    grades_repo: ActivityGradesRepository = Depends(get_activity_grade_repository),
) -> AnalyticsService:
    return AnalyticsService(
        class_repo=class_repo,
        student_repo=student_repo,
        activity_repo=activity_repo,
        enrollment_repo=enrollment_repo,
        grades_repo=grades_repo,
    )


def get_dashboard_service(
    class_repo: SupabaseClassRepository = Depends(get_class_repository),
    student_repo: SupabaseStudentRepository = Depends(get_student_repository),
    activity_repo: SupabaseActivityRepository = Depends(get_activity_repository),
    enrollment_repo: SupabaseEnrollmentRepository = Depends(get_enrollment_repository),
    grades_repo: ActivityGradesRepository = Depends(get_activity_grade_repository),
) -> DashboardService:
    return DashboardService(
        class_repo=class_repo,
        student_repo=student_repo,
        activity_repo=activity_repo,
        enrollment_repo=enrollment_repo,
        grades_repo=grades_repo,
    )
