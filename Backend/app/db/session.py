from __future__ import annotations

from typing import Optional
from app.core.config import settings
from supabase import Client, ClientOptions, create_client

# Global clients to reuse connections/sessions where possible
_GLOBAL_ANON_CLIENT: Optional[Client] = None
_GLOBAL_SERVICE_CLIENT: Optional[Client] = None


def get_supabase_client() -> Client:
    """
    Returns a global anonymous Supabase client.
    Use this for operations that don't require user authentication context
    or for operations that accept a JWT explicitly (like auth.get_user).
    """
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
    """
    Creates a new Supabase client for a specific user session.
    We must create a new client here because 'set_session' and 'postgrest.auth'
    modify the client's internal state (headers), which would cause race conditions
    if we tried to reuse a global client.
    """
    if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
        raise RuntimeError("Supabase credentials are not configured")
        
    # We purposefully do NOT use get_supabase_client() here to avoid polluting the global instance
    client = create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_KEY,
        options=ClientOptions(persist_session=False),
    )
    
    # client.auth.set_session(access_token=access_token, refresh_token="")
    # Explicitly update headers to ensure PostgREST receives the token
    client.postgrest.auth(access_token)
    return client


def get_supabase_service_client() -> Client:
    """
    Returns a global service role Supabase client.
    """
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
