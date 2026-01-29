from app.api.v1.api import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import JSONResponse
from postgrest.exceptions import APIError as PostgrestAPIError
import time

setup_logging()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc",
)

app.add_middleware(GZipMiddleware, minimum_size=1000)

if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_origin_regex="https://assistente-educacional.*\.vercel\.app",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["*"],
    )

@app.middleware("http")
async def add_performance_headers(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    
    response.headers["X-Process-Time"] = str(process_time)
    
    if request.method == "GET":
        if "/dashboard/" in request.url.path or any(
            endpoint in request.url.path 
            for endpoint in ["/classes/", "/students/", "/activities/", "/materials/"]
        ):
            response.headers["Cache-Control"] = "private, max-age=300"
    
    return response

app.include_router(api_router, prefix=settings.API_V1_STR)

@app.exception_handler(PostgrestAPIError)
async def postgrest_api_error_handler(request, exc: PostgrestAPIError):
    payload = exc.args[0] if exc.args and isinstance(exc.args[0], dict) else {"message": str(exc)}
    message = payload.get("message") if isinstance(payload, dict) else str(payload)
    code = payload.get("code") if isinstance(payload, dict) else None
    
    content = {"detail": message, "code": code}
    if settings.DEBUG:
        content["supabase"] = payload
        
    return JSONResponse(
        status_code=400,
        content=content,
    )

@app.get("/") 
def root(): 
    return { 
        "message": "Welcome to Assistente Educacional API", 
        "docs": f"{settings.API_V1_STR}/docs", 
    }
