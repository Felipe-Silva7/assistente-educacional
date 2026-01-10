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
    SupabaseUserRepository,
)
from app.db.session import get_supabase_client
from app.domain.schemas import TokenPayload, UserPublic
from app.services.crud_service import CrudService
from app.services.materials_service import MaterialsService
from app.services.users_service import UsersService
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from pydantic import ValidationError
from supabase import Client
from uuid import UUID

reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/login/access-token"
)


_supabase_client: Client | None = None


def get_supabase() -> Client:
    global _supabase_client
    if _supabase_client is None:
        _supabase_client = get_supabase_client()
    return _supabase_client


def get_user_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseUserRepository:
    return SupabaseUserRepository(client)


def get_user_service(
    repo: SupabaseUserRepository = Depends(get_user_repository),
) -> UsersService:
    return UsersService(repo)


async def get_current_user(
    token: str = Depends(reusable_oauth2),
    repo: SupabaseUserRepository = Depends(get_user_repository),
) -> UserPublic:
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
    except (JWTError, ValidationError):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )
    if not token_data.sub:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )
    try:
        user_id = UUID(token_data.sub)
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )

    user = await repo.get(user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate credentials",
        )
    return UserPublic.model_validate(user.model_dump(exclude={"hashed_password"}))


def get_material_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseMaterialRepository:
    return SupabaseMaterialRepository(client)


def get_material_service(
    repo: SupabaseMaterialRepository = Depends(get_material_repository),
) -> MaterialsService:
    return MaterialsService(repo)


def get_discipline_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseDisciplineRepository:
    return SupabaseDisciplineRepository(client)


def get_discipline_service(
    repo: SupabaseDisciplineRepository = Depends(get_discipline_repository),
) -> CrudService:
    return CrudService(repo)


def get_unit_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseUnitRepository:
    return SupabaseUnitRepository(client)


def get_unit_service(
    repo: SupabaseUnitRepository = Depends(get_unit_repository),
) -> CrudService:
    return CrudService(repo)


def get_unit_material_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseUnitMaterialRepository:
    return SupabaseUnitMaterialRepository(client)


def get_unit_material_service(
    repo: SupabaseUnitMaterialRepository = Depends(get_unit_material_repository),
) -> CrudService:
    return CrudService(repo)


def get_class_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseClassRepository:
    return SupabaseClassRepository(client)


def get_class_service(
    repo: SupabaseClassRepository = Depends(get_class_repository),
) -> CrudService:
    return CrudService(repo)


def get_student_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseStudentRepository:
    return SupabaseStudentRepository(client)


def get_student_service(
    repo: SupabaseStudentRepository = Depends(get_student_repository),
) -> CrudService:
    return CrudService(repo)


def get_enrollment_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseEnrollmentRepository:
    return SupabaseEnrollmentRepository(client)


def get_enrollment_service(
    repo: SupabaseEnrollmentRepository = Depends(get_enrollment_repository),
) -> CrudService:
    return CrudService(repo)


def get_report_repository(
    client: Client = Depends(get_supabase),
) -> SupabaseReportRepository:
    return SupabaseReportRepository(client)


def get_report_service(
    repo: SupabaseReportRepository = Depends(get_report_repository),
) -> CrudService:
    return CrudService(repo)
