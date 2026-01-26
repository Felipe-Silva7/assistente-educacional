from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException  # add BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from postgrest.exceptions import APIError as PostgrestAPIError

# Configurar logging
setup_logging()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc",
)

# Configurar CORS
if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.include_router(api_router, prefix=settings.API_V1_STR)


@app.exception_handler(PostgrestAPIError)
async def postgrest_api_error_handler(request, exc: PostgrestAPIError):
    payload = exc.args[0] if exc.args and isinstance(exc.args[0], dict) else {"message": str(exc)}
    message = payload.get("message") if isinstance(payload, dict) else str(payload)
    code = payload.get("code") if isinstance(payload, dict) else None
    return JSONResponse(
        status_code=400,
        content={"detail": message, "code": code, "supabase": payload},
    )

 


@app.get("/") 
def root(): 
    return { 
        "message": "Welcome to Assistente Educacional API", 
        "docs": f"{settings.API_V1_STR}/docs", 
    }
