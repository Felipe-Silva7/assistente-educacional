from app.core.config import settings
from app.db.repositories import (
    SupabaseClassRepository,
    SupabaseDisciplineRepository,
    SupabaseEnrollmentRepository,
    SupabaseMaterialRepository,
    SupabaseReportRepository,
    SupabaseStudentRepository,
    SupabaseUnitMaterialRepository,
    SupabaseUnitRepository,
)
from app.db.session import (
    get_supabase_client,
    get_supabase_service_client,
    get_supabase_user_client,
)
from app.domain.schemas import UserPublic
from app.services.crud_service import CrudService
from app.services.materials_service import MaterialsService
from anyio import to_thread
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from supabase import Client
from uuid import UUID

reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/login/access-token"
)


def get_supabase_anon() -> Client:
    return get_supabase_client()


def get_supabase_service() -> Client:
    return get_supabase_service_client()


def get_supabase_user(token: str = Depends(reusable_oauth2)) -> Client:
    return get_supabase_user_client(token)


async def get_current_user(
    token: str = Depends(reusable_oauth2),
    anon_client: Client = Depends(get_supabase_anon),
) -> UserPublic:
    def _get_user():
        return anon_client.auth.get_user(jwt=token)

    user_resp = await to_thread.run_sync(_get_user)
    if not user_resp or not getattr(user_resp, "user", None):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )

    supa_user = user_resp.user
    try:
        user_id = UUID(str(supa_user.id))
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )

    user_client = get_supabase_user_client(token)
    service_client = get_supabase_service_client()

    def _get_profile():
        try:
            return (
                user_client.table("users")
                .select("*")
                .eq("id", str(user_id))
                .limit(1)
                .execute()
            )
        except Exception:
            return (
                service_client.table("users")
                .select("*")
                .eq("id", str(user_id))
                .limit(1)
                .execute()
            )

    profile_resp = await to_thread.run_sync(_get_profile)
    rows = getattr(profile_resp, "data", None) or []
    if rows:
        return UserPublic.model_validate(rows[0])

    email = getattr(supa_user, "email", None)
    if not email:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )
    return UserPublic(id=user_id, email=email)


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
