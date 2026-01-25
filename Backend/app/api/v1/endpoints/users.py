from typing import Any

from anyio import to_thread
from app.api.deps import (
    get_current_user,
    get_supabase_anon,
    get_supabase_service,
    get_supabase_user,
)
from app.domain.schemas import UserCreate, UserProfileUpdate, UserPublic
from fastapi import APIRouter, Depends, HTTPException, status
from supabase import Client

router = APIRouter()


@router.post("/", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_in: UserCreate,
    anon_client: Client = Depends(get_supabase_anon),
    service_client: Client = Depends(get_supabase_service),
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
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )

    user = getattr(auth_resp, "user", None)
    if not user or not getattr(user, "id", None) or not getattr(user, "email", None):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Could not create user",
        )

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
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )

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
