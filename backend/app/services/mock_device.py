import asyncio
import random
import logging
from datetime import datetime
from typing import Callable, Optional
from ..models.message import Message
from .device_interface import DeviceInterface

logger = logging.getLogger(__name__)

# 模拟联系人池（暂不使用头像，实际使用时从微信 API 获取）
MOCK_CONTACTS = [
    {"id": "user001", "name": "张三", "avatar": ""},
    {"id": "user002", "name": "李四", "avatar": ""},
    {"id": "user003", "name": "王五", "avatar": ""},
]

# 模拟消息池
MOCK_MESSAGES = [
    "你好，在吗？",
    "今天天气不错",
    "周末有空吗？",
    "文件已发送，请查收",
    "会议改到下午3点",
    "收到，谢谢！",
]

class MockDevice(DeviceInterface):
    def __init__(self):
        self._message_callback: Optional[Callable] = None
        self._running = False
        self._task = None

    async def initialize(self):
        logger.info("[MOCK DEVICE] 初始化完成")

    async def start_listening(self, callback: Callable):
        self._message_callback = callback
        self._running = True
        self._task = asyncio.create_task(self._generate_messages())
        logger.info("[MOCK DEVICE] 开始监听消息")

    async def _generate_messages(self):
        """后台任务：定期生成随机消息"""
        while self._running:
            await asyncio.sleep(random.randint(5, 10))

            # 随机选择联系人和消息
            contact = random.choice(MOCK_CONTACTS)
            content = random.choice(MOCK_MESSAGES)

            # 构造消息对象
            message = Message(
                id=f"msg_{datetime.now().timestamp()}",
                chat_id=contact["id"],
                chat_name=contact["name"],
                avatar=contact["avatar"],
                content=content,
                timestamp=datetime.now().isoformat(),
                is_self=False,
            )

            logger.info(f"[MOCK DEVICE] 接收消息 <- {contact['name']}: {content}")

            # 通过回调推送消息
            if self._message_callback:
                await self._message_callback(message)

    async def send_message(self, chat_id: str, content: str) -> dict:
        """模拟发送消息"""
        # 查找联系人名称
        contact = next((c for c in MOCK_CONTACTS if c["id"] == chat_id), None)
        contact_name = contact["name"] if contact else chat_id

        # 打印格式化日志
        logger.info(f"[MOCK DEVICE] 正在发送 -> 目标: {contact_name} | 内容: {content} | 状态: 成功")

        # 模拟网络延迟
        await asyncio.sleep(0.2)

        # 构造回显消息（标记为自己发送）
        message = Message(
            id=f"msg_{datetime.now().timestamp()}",
            chat_id=chat_id,
            chat_name=contact_name,
            avatar=contact["avatar"] if contact else "",
            content=content,
            timestamp=datetime.now().isoformat(),
            is_self=True,
        )

        # 通过回调推送回显消息
        if self._message_callback:
            await self._message_callback(message)

        return {"status": "success", "message_id": message.id}

    async def get_status(self) -> dict:
        return {
            "connected": True,
            "mode": "Mock Mode",
            "device_info": {"type": "simulator", "version": "1.0.0"}
        }

    async def stop(self):
        self._running = False
        if self._task:
            self._task.cancel()
        logger.info("[MOCK DEVICE] 已停止")
