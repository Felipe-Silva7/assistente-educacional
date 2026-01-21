from app.api.v1.endpoints import entities, health, login, materials, users
from fastapi import APIRouter
from app.api.v1.endpoints import lessons  
from app.api.v1.endpoints import evaluation

api_router = APIRouter()
api_router.include_router(login.router, tags=["login"])
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(materials.router, prefix="/materials", tags=["Materials"])
api_router.include_router(entities.router, tags=["Entities"])
api_router.include_router(users.router, prefix="/users", tags=["Users"]) 
api_router.include_router(evaluation.router, tags=["evaluation"])
api_router.include_router(lessons.router, tags=["lessons"])