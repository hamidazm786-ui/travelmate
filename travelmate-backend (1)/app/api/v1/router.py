# app/api/v1/router.py
# ============================================================
#  V1 API Router — registers all route modules
# ============================================================

from fastapi import APIRouter
from app.api.v1.routes import travel, chat, search, files, health

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(health.router)
api_router.include_router(travel.router)
api_router.include_router(chat.router)
api_router.include_router(search.router)
api_router.include_router(files.router)
