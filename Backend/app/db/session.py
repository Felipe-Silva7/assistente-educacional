from __future__ import annotations

from app.core.config import settings
from supabase import Client, create_client


def get_supabase_client() -> Client:
    if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
        raise RuntimeError("Supabase credentials are not configured")
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)
