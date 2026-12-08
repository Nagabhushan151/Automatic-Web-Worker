# Pydantic chat schemas. We will write this together.


from datetime import datetime

from pydantic import BaseModel, ConfigDict

from src.app.schemas.message import MessageResponse


class ChatCreate(BaseModel):
    title: str = "New Chat"


class ChatUpdate(BaseModel):
    title: str


class ChatResponse(BaseModel):
    id: int
    title: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ChatDetailResponse(ChatResponse):
    messages: list[MessageResponse] = []
