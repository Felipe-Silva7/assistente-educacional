from app.api.v1.endpoints import entities, health, login, materials, users, dashboard
from fastapi import APIRouter
from app.api.v1.endpoints import lessons

api_router = APIRouter()
api_router.include_router(login.router, tags=["Login"])
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
api_router.include_router(materials.router, prefix="/materials", tags=["Materials"])
api_router.include_router(entities.router, tags=["Entities"])
api_router.include_router(users.router, prefix="/users", tags=["Users"]) 
api_router.include_router(lessons.router, tags=["Lessons"])