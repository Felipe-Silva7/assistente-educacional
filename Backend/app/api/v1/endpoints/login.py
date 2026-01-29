from typing import Any

from anyio import to_thread
from app.api.deps import get_supabase_anon
from app.domain.schemas import Token
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from supabase import Client

router = APIRouter()


@router.post("/login/access-token", response_model=Token)
async def login_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),
    client: Client = Depends(get_supabase_anon),
) -> Any:
    email = str(form_data.username).strip().lower()
    password = form_data.password

    def _sign_in():
        return client.auth.sign_in_with_password({"email": email, "password": password})

    try:
        auth_resp = await to_thread.run_sync(_sign_in)
    except Exception as e:
        error_msg = str(e)
        if "invalid login credentials" in error_msg.lower():
            error_msg = "Email ou senha incorretos"
        
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg,
        )

    session = getattr(auth_resp, "session", None)
    access_token = getattr(session, "access_token", None) if session else None
    if not access_token:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email ou senha incorretos",
        )
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }
