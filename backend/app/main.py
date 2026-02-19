from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import logging

from .services.mock_device import MockDevice
from .services.websocket_manager import WebSocketManager
from .api import routes
from .models.message import Message

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

app = FastAPI(title="WeChat-Bridge-Web API")

# CORS 配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 全局实例
ws_manager = WebSocketManager()
device = MockDevice()

# 注入设备到路由
routes.set_device(device)
app.include_router(routes.router)

@app.on_event("startup")
async def startup_event():
    """应用启动时初始化设备"""
    await device.initialize()

    # 定义消息回调：收到消息后广播到所有 WebSocket 客户端
    async def on_message_received(message: Message):
        await ws_manager.broadcast(message.dict())

    await device.start_listening(on_message_received)

@app.on_event("shutdown")
async def shutdown_event():
    """应用关闭时停止设备"""
    await device.stop()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket 连接端点"""
    await ws_manager.connect(websocket)
    try:
        while True:
            # 保持连接活跃（可以接收客户端心跳包）
            await websocket.receive_text()
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket)
