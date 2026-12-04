# Chat API endpoints. We will write this together.

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from src.app.services.chat_service import chat_service


router = APIRouter()


class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        description="User message",
    )


class ChatResponse(BaseModel):
    user_message: str
    assistant_response: str


@router.post("/", response_model=ChatResponse)
async def send_message(request: ChatRequest):
    try:
        assistant_response = await chat_service.process_message(
            request.message
        )

        return ChatResponse(
            user_message=request.message,
            assistant_response=assistant_response,
        )

    except RuntimeError as exc:
        raise HTTPException(
            status_code=503,
            detail=str(exc),
        ) from exc

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        ) from exc
