from __future__ import annotations

from app.core.config import settings
from supabase import Client, ClientOptions, create_client


def get_supabase_client() -> Client:
    if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
        raise RuntimeError("Supabase credentials are not configured")
    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_KEY,
        options=ClientOptions(persist_session=False),
    )


def get_supabase_user_client(access_token: str) -> Client:
    client = get_supabase_client()
    client.auth.set_session(access_token=access_token, refresh_token="")
    # Explicitly update headers to ensure PostgREST receives the token
    client.postgrest.auth(access_token)
    return client


def get_supabase_service_client() -> Client:
    if not settings.SUPABASE_URL or not settings.SUPABASE_SERVICE_ROLE_KEY:
        raise RuntimeError("Supabase service role credentials are not configured")
    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_SERVICE_ROLE_KEY,
        options=ClientOptions(persist_session=False),
    )
