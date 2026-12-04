# FastAPI application entry point. We will write this together.
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.app.config import settings
from src.app.api.routes.chat import router as chat_router
app = FastAPI(
    title=settings.APP_NAME,
    description="Local AI-powered assistant and web automation platform.",
    version="1.0.0",
)


# Allow communication between React and FastAPI.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(chat_router, prefix="/api/chat", tags=["Chat"])

@app.get("/")
async def root():
    return {
        "message": "Automatic Web Worker API is running",
        "application": settings.APP_NAME,
        "environment": settings.APP_ENV,
    }


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "application": settings.APP_NAME,
    }
