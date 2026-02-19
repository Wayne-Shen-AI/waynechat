# WeChat-Bridge-Web MVP

通过 Web 界面管理微信消息的 MVP 项目。

## 项目概述

这是一个全栈 Web 应用，允许你通过浏览器实时接收和发送微信消息。当前版本使用 **Mock 设备层** 模拟消息收发，无需连接真实 Android 设备即可完整体验所有功能。

### 核心特性

- ✅ **实时消息推送** - 基于 WebSocket 的双向通信
- ✅ **聊天列表管理** - 自动聚合会话，显示最后一条消息
- ✅ **消息收发** - 完整的聊天界面，支持发送和接收消息
- ✅ **自动重连机制** - WebSocket 断线自动重连
- ✅ **Mock 设备模拟** - 每 5-10 秒自动生成随机消息
- ✅ **完全解耦架构** - 未来可无缝切换到真实设备

## 技术栈

### Backend
- **FastAPI** - 现代高性能 Python Web 框架
- **WebSocket** - 实时双向通信
- **Pydantic** - 数据验证和序列化
- **Uvicorn** - ASGI 服务器

### Frontend
- **React 18** - UI 框架
- **Vite** - 极速构建工具
- **Tailwind CSS** - 实用优先的 CSS 框架

## 快速开始

### 方式一：一键启动（推荐）

```bash
chmod +x start.sh
./start.sh
```

启动后访问：
- **前端界面**: http://localhost:3000
- **后端 API**: http://localhost:8000
- **API 文档**: http://localhost:8000/docs

### 方式二：手动启动

**启动后端**:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**启动前端**（新终端窗口）:
```bash
cd frontend
npm install
npm run dev
```

## 使用指南

### 1. 启动应用
运行 `./start.sh` 后，系统会自动：
- 检查 Python 和 Node.js 环境
- 安装后端依赖（首次运行）
- 安装前端依赖（首次运行）
- 启动后端服务（端口 8000）
- 启动前端服务（端口 3000）

### 2. 体验功能

打开浏览器访问 http://localhost:3000，你将看到：

1. **自动接收消息**：每隔 5-10 秒，会有随机联系人（张三、李四、王五）发来消息
2. **聊天列表更新**：左侧会自动显示有新消息的联系人
3. **点击聊天**：选择左侧联系人，右侧显示完整聊天记录
4. **发送消息**：在底部输入框输入内容并发送，消息会显示在右侧（蓝色气泡）
5. **查看日志**：后端终端会打印格式化的发送日志

### 3. 验证 Mock 设备

后端终端会显示类似以下日志：
```
[MOCK DEVICE] 接收消息 <- 张三: 你好，在吗？
[MOCK DEVICE] 正在发送 -> 目标: 李四 | 内容: 收到 | 状态: 成功
```

## 项目结构

```
waynechat/
├── backend/                      # FastAPI 后端
│   ├── app/
│   │   ├── main.py               # 应用入口
│   │   ├── api/
│   │   │   └── routes.py         # REST API 路由
│   │   ├── services/
│   │   │   ├── device_interface.py    # 设备抽象接口
│   │   │   ├── mock_device.py         # Mock 设备实现
│   │   │   └── websocket_manager.py   # WebSocket 管理
│   │   └── models/
│   │       └── message.py        # 数据模型
│   └── requirements.txt
├── frontend/                     # React 前端
│   ├── src/
│   │   ├── components/           # UI 组件
│   │   │   ├── ChatList.jsx
│   │   │   ├── MessagePanel.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   └── InputBox.jsx
│   │   ├── hooks/
│   │   │   └── useWebSocket.js   # WebSocket Hook
│   │   ├── services/
│   │   │   └── api.js            # API 请求封装
│   │   ├── App.jsx               # 主应用
│   │   └── main.jsx              # 入口文件
│   └── package.json
├── start.sh                      # 一键启动脚本
└── README.md                     # 本文档
```

## API 文档

启动后端后，访问 http://localhost:8000/docs 查看完整的 API 文档（Swagger UI）。

### 主要接口

#### 1. 获取设备状态
```http
GET /api/status
```

响应示例：
```json
{
  "connected": true,
  "mode": "Mock Mode",
  "device_info": {
    "type": "simulator",
    "version": "1.0.0"
  }
}
```

#### 2. 发送消息
```http
POST /api/send
Content-Type: application/json

{
  "chat_id": "user001",
  "content": "你好"
}
```

响应示例：
```json
{
  "status": "success",
  "message_id": "msg_1234567890.123"
}
```

#### 3. WebSocket 连接
```
ws://localhost:8000/ws
```

接收的消息格式：
```json
{
  "id": "msg_1234567890.123",
  "chat_id": "user001",
  "chat_name": "张三",
  "avatar": "https://i.pravatar.cc/150?img=1",
  "content": "你好，在吗？",
  "timestamp": "2024-01-01T12:00:00",
  "is_self": false
}
```

## 开发说明

### 自定义 Mock 消息

编辑 [backend/app/services/mock_device.py](backend/app/services/mock_device.py)：

```python
# 添加更多联系人
MOCK_CONTACTS = [
    {"id": "user004", "name": "赵六", "avatar": "https://i.pravatar.cc/150?img=4"},
    # ...
]

# 添加更多消息
MOCK_MESSAGES = [
    "你的自定义消息",
    # ...
]
```

### 扩展真实设备

当你有真实 Android 设备时，只需：

1. 创建 [backend/app/services/real_device.py](backend/app/services/real_device.py)：

```python
from .device_interface import DeviceInterface

class RealDevice(DeviceInterface):
    async def initialize(self):
        # 连接真实设备 API
        pass

    async def send_message(self, chat_id: str, content: str):
        # 调用真实设备发送消息
        pass

    # 实现其他接口方法...
```

2. 在 [backend/app/main.py](backend/app/main.py) 中替换设备实例：

```python
# 注释掉 Mock 设备
# device = MockDevice()

# 启用真实设备
from .services.real_device import RealDevice
device = RealDevice()
```

**无需修改任何其他代码！**

### 调整消息生成频率

修改 [backend/app/services/mock_device.py:53](backend/app/services/mock_device.py#L53)：

```python
# 从 5-10 秒改为 3-5 秒
await asyncio.sleep(random.randint(3, 5))
```

## 常见问题

### Q: 前端显示"未连接"状态？
**A**: 检查后端是否正常运行。访问 http://localhost:8000/api/status 确认后端服务可用。

### Q: 没有收到 Mock 消息？
**A**:
1. 确认后端终端有 `[MOCK DEVICE] 接收消息` 日志
2. 检查浏览器控制台是否有 WebSocket 连接错误
3. 刷新页面重新建立连接

### Q: 发送消息失败？
**A**:
1. 确保已选择左侧的某个联系人
2. 检查后端终端是否有错误日志
3. 查看浏览器 Network 面板的 `/api/send` 请求状态

### Q: 如何停止服务？
**A**: 在运行 `start.sh` 的终端按 `Ctrl+C`，脚本会自动清理前后端进程。

## 架构亮点

### 1. 完全解耦的设备层
通过抽象接口 `DeviceInterface`，业务逻辑与设备实现完全分离。切换 Mock 到真实设备只需修改一行代码。

### 2. 回调机制
Mock Device 通过回调函数推送消息，不直接依赖 WebSocket，保持了高度的灵活性。

### 3. 自动重连
前端 WebSocket 断线后自动重连，提升用户体验。

### 4. 单向数据流
React 组件采用单向数据流设计，状态管理清晰，易于维护。

## 未来扩展

- [ ] 接入真实 Android 设备
- [ ] 添加消息搜索功能
- [ ] 支持图片、文件传输
- [ ] 多设备同步
- [ ] 消息持久化存储
- [ ] 用户认证和权限管理

## 许可证

MIT License

---

**开发者**: Wayne Shen
**项目启动日期**: 2024
**技术支持**: 如有问题，请查看后端终端日志和浏览器控制台
