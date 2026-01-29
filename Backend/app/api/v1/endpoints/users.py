from typing import Any

from anyio import to_thread
from app.api.deps import (
    get_current_user,
    get_supabase_anon,
    get_supabase_service,
    get_supabase_service_optional,
    get_supabase_user,
)
from app.domain.schemas import UserCreate, UserProfileUpdate, UserPublic
from fastapi import APIRouter, Depends, HTTPException, status
from supabase import Client
from typing import Optional

router = APIRouter()


@router.post("/", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_in: UserCreate,
    anon_client: Client = Depends(get_supabase_anon),
    service_client: Optional[Client] = Depends(get_supabase_service_optional),
) -> Any:
    email = str(user_in.email).strip().lower()
    password = user_in.password

    def _sign_up():
        options: dict[str, Any] = {}
        data: dict[str, Any] = {}
        if user_in.full_name:
            data["full_name"] = user_in.full_name
        if user_in.institution:
            data["institution"] = user_in.institution
        if data:
            options["data"] = data
        payload: dict[str, Any] = {"email": email, "password": password}
        if options:
            payload["options"] = options
        return anon_client.auth.sign_up(payload)

    try:
        auth_resp = await to_thread.run_sync(_sign_up)
    except Exception as e:
        error_msg = str(e)
        if "user already registered" in error_msg.lower():
            error_msg = "Este e-mail já está cadastrado"
        
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg,
        )

    user = getattr(auth_resp, "user", None)
    if not user or not getattr(user, "id", None) or not getattr(user, "email", None):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Não foi possível criar o usuário",
        )

    if service_client:
        def _upsert_profile():
            payload: dict[str, Any] = {
                "id": str(user.id),
                "email": str(user.email),
                "is_active": True,
                "full_name": user_in.full_name,
                "institution": user_in.institution,
            }
            return service_client.table("users").upsert(payload).execute()

        try:
            await to_thread.run_sync(_upsert_profile)
        except Exception:
            pass

    institution = str(user_in.institution).strip() if user_in.institution else None
    city = str(user_in.city).strip() if user_in.city else None
    school_payload: dict[str, Any] = {
        "user_id": str(user.id),
        "name": institution or "Minha Escola",
        "institution": institution,
        "city": city,
        "is_default": True,
        "color": "#1967d2",
    }

    def _create_default_school_profile_with_service():
        if not service_client:
            raise RuntimeError("Service client não configurado")
        return service_client.table("school_profiles").insert(school_payload).execute()

    def _sign_in_after_signup():
        return anon_client.auth.sign_in_with_password(
            {"email": email, "password": password}
        )

    try:
        await to_thread.run_sync(_create_default_school_profile_with_service)
    except Exception:
        try:
            auth_login = await to_thread.run_sync(_sign_in_after_signup)
            access_token = getattr(getattr(auth_login, "session", None), "access_token", None)
            if access_token:
                from app.db.session import get_supabase_user_client

                user_client = get_supabase_user_client(access_token)

                def _create_with_user_token():
                    return (
                        user_client.table("school_profiles")
                        .insert(school_payload)
                        .execute()
                    )

                await to_thread.run_sync(_create_with_user_token)
        except Exception:
            pass

    return UserPublic(
        id=user.id,
        email=user.email,
        is_active=True,
        full_name=user_in.full_name,
        institution=user_in.institution,
    )


@router.get("/me", response_model=UserPublic)
async def read_me(current_user: UserPublic = Depends(get_current_user)) -> Any:
    return current_user


@router.put("/me", response_model=UserPublic)
async def update_me(
    payload: UserProfileUpdate,
    current_user: UserPublic = Depends(get_current_user),
    client: Client = Depends(get_supabase_user),
) -> Any:
    update_data = payload.model_dump(mode="json", exclude_unset=True, exclude_none=True)
    if not update_data:
        return current_user

    def _upsert_profile():
        upsert_payload: dict[str, Any] = {
            "id": str(current_user.id),
            "email": str(current_user.email),
            **update_data,
        }
        return client.table("users").upsert(upsert_payload).execute()

    try:
        resp = await to_thread.run_sync(_upsert_profile)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

    rows = getattr(resp, "data", None) or []
    if not rows:
        return current_user
    return UserPublic.model_validate(rows[0])


@router.delete("/me", response_model=bool)
async def delete_me(
    current_user: UserPublic = Depends(get_current_user),
    service_client: Client = Depends(get_supabase_service),
) -> Any:
    user_id = str(current_user.id)

    def _run():
        for table_name in (
            "activity_grades",
            "enrollments",
            "activities",
            "students",
            "classes",
            "materials",
            "reports",
            "unit_materials",
            "units",
            "disciplines",
            "school_profiles",
        ):
            service_client.table(table_name).delete().eq("user_id", user_id).execute()

        service_client.table("users").delete().eq("id", user_id).execute()

        admin = getattr(service_client.auth, "admin", None)
        if not admin or not hasattr(admin, "delete_user"):
            raise RuntimeError("Supabase admin client indisponível para deletar usuário")
        admin.delete_user(user_id)

        return True

    try:
        return await to_thread.run_sync(_run)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
