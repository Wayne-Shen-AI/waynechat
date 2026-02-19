from fastapi import APIRouter, HTTPException
from ..models.message import SendMessageRequest

router = APIRouter()

# 这些变量将在 main.py 中注入
device = None

def set_device(device_instance):
    global device
    device = device_instance

@router.get("/api/status")
async def get_status():
    """获取设备连接状态"""
    if not device:
        raise HTTPException(status_code=500, detail="Device not initialized")

    status = await device.get_status()
    return status

@router.post("/api/send")
async def send_message(request: SendMessageRequest):
    """发送消息"""
    if not device:
        raise HTTPException(status_code=500, detail="Device not initialized")

    result = await device.send_message(request.chat_id, request.content)
    return result
