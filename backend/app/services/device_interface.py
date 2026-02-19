from abc import ABC, abstractmethod
from typing import Callable, Optional

class DeviceInterface(ABC):
    """设备接口抽象基类 - 未来可替换为真实设备实现"""

    @abstractmethod
    async def initialize(self):
        """初始化设备连接"""
        pass

    @abstractmethod
    async def start_listening(self, callback: Callable):
        """启动消息监听

        Args:
            callback: 接收到消息时的回调函数 callback(message: Message)
        """
        pass

    @abstractmethod
    async def send_message(self, chat_id: str, content: str) -> dict:
        """发送消息到指定联系人

        Returns:
            {"status": "success", "message_id": "..."}
        """
        pass

    @abstractmethod
    async def get_status(self) -> dict:
        """获取设备连接状态

        Returns:
            {"connected": bool, "mode": str, "device_info": dict}
        """
        pass

    @abstractmethod
    async def stop(self):
        """停止设备连接"""
        pass
