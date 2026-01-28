from __future__ import annotations

from typing import Optional
from app.core.config import settings
from supabase import Client, ClientOptions, create_client

_GLOBAL_ANON_CLIENT: Optional[Client] = None
_GLOBAL_SERVICE_CLIENT: Optional[Client] = None

def get_supabase_client() -> Client:
    global _GLOBAL_ANON_CLIENT
    
    if _GLOBAL_ANON_CLIENT is None:
        if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
            raise RuntimeError("Supabase credentials are not configured")
        
        _GLOBAL_ANON_CLIENT = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_KEY,
            options=ClientOptions(persist_session=False),
        )
    
    return _GLOBAL_ANON_CLIENT

def get_supabase_user_client(access_token: str) -> Client:
    if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
        raise RuntimeError("Supabase credentials are not configured")
        
    client = create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_KEY,
        options=ClientOptions(persist_session=False),
    )
    
    client.postgrest.auth(access_token)
    return client

def get_supabase_service_client() -> Client:
    global _GLOBAL_SERVICE_CLIENT
    
    if _GLOBAL_SERVICE_CLIENT is None:
        if not settings.SUPABASE_URL or not settings.SUPABASE_SERVICE_ROLE_KEY:
            raise RuntimeError("Supabase service role credentials are not configured")
            
        _GLOBAL_SERVICE_CLIENT = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_SERVICE_ROLE_KEY,
            options=ClientOptions(persist_session=False),
        )
        
    return _GLOBAL_SERVICE_CLIENT
