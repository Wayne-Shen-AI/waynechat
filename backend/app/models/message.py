from pydantic import BaseModel

class Message(BaseModel):
    id: str
    chat_id: str
    chat_name: str
    avatar: str
    content: str
    timestamp: str
    is_self: bool = False

class SendMessageRequest(BaseModel):
    chat_id: str
    content: str
