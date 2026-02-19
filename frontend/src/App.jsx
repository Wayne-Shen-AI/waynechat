import { useState, useEffect } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { api } from './services/api';
import ChatList from './components/ChatList';
import MessagePanel from './components/MessagePanel';
import FakeWorkspace from './components/FakeWorkspace';
import PasswordModal from './components/PasswordModal';

function App() {
  const { messages, connected } = useWebSocket();
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [currentMessages, setCurrentMessages] = useState([]);

  // 认证状态：false = 显示假页面，true = 显示真实聊天
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [titleClickCount, setTitleClickCount] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);

  // 根据消息更新聊天列表
  useEffect(() => {
    const chatMap = new Map();

    messages.forEach((msg) => {
      if (!chatMap.has(msg.chat_id)) {
        chatMap.set(msg.chat_id, {
          id: msg.chat_id,
          name: msg.chat_name,
          avatar: msg.avatar,
          lastMessage: msg.content,
          timestamp: msg.timestamp,
        });
      } else {
        const chat = chatMap.get(msg.chat_id);
        chat.lastMessage = msg.content;
        chat.timestamp = msg.timestamp;
      }
    });

    setChats(Array.from(chatMap.values()).sort((a, b) =>
      new Date(b.timestamp) - new Date(a.timestamp)
    ));
  }, [messages]);

  // 更新当前聊天的消息
  useEffect(() => {
    if (currentChatId) {
      const filtered = messages.filter((msg) => msg.chat_id === currentChatId);
      setCurrentMessages(filtered);
    }
  }, [messages, currentChatId]);

  // 紧急退出快捷键：Esc 键立即返回假页面
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && isAuthenticated) {
        e.preventDefault();
        setIsAuthenticated(false);
        console.log('🚨 紧急退出，返回伪装页面');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isAuthenticated]);

  // 处理标题点击（三击触发密码输入）
  const handleTitleClick = () => {
    const now = Date.now();

    // 如果距离上次点击超过1秒，重置计数
    if (now - lastClickTime > 1000) {
      setTitleClickCount(1);
    } else {
      setTitleClickCount(prev => prev + 1);
    }

    setLastClickTime(now);

    // 三击触发
    if (titleClickCount + 1 >= 3) {
      setShowPasswordModal(true);
      setTitleClickCount(0);
    }
  };

  // 密码验证成功
  const handlePasswordCorrect = () => {
    setIsAuthenticated(true);
    setShowPasswordModal(false);
    console.log('✅ 认证成功，进入真实界面');
  };

  const handleSendMessage = async (content) => {
    if (!currentChatId || !content.trim()) return;

    try {
      await api.sendMessage(currentChatId, content);
    } catch (error) {
      console.error('发送消息失败:', error);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* 顶部导航栏 */}
      <header className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1
              className="text-xl font-bold text-gray-800 cursor-pointer select-none"
              onClick={handleTitleClick}
            >
              📊 工作台
            </h1>
            <nav className="flex gap-4 text-sm text-gray-600">
              <span className="cursor-pointer hover:text-blue-600">项目</span>
              <span className="cursor-pointer hover:text-blue-600">任务</span>
              <span className="cursor-pointer hover:text-blue-600">文档</span>
              <span className="cursor-pointer hover:text-blue-600">统计</span>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {new Date().toLocaleDateString('zh-CN', {
                month: 'long',
                day: 'numeric',
                weekday: 'short'
              })}
            </span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-gray-400'}`} />
              <span className="text-sm text-gray-600">
                {connected ? '在线' : '离线'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 主体区域 */}
      {isAuthenticated ? (
        // 真实的聊天界面
        <div className="flex-1 flex overflow-hidden">
          <ChatList
            chats={chats}
            currentChatId={currentChatId}
            onSelectChat={setCurrentChatId}
            disguiseMode={false}
          />
          <MessagePanel
            messages={currentMessages}
            onSendMessage={handleSendMessage}
            disguiseMode={false}
          />
        </div>
      ) : (
        // 假的项目管理界面
        <FakeWorkspace />
      )}

      {/* 密码验证弹窗 */}
      {showPasswordModal && (
        <PasswordModal
          onCorrectPassword={handlePasswordCorrect}
          onCancel={() => setShowPasswordModal(false)}
        />
      )}

      {/* 紧急退出提示（仅在真实界面显示） */}
      {isAuthenticated && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-3 py-2 rounded text-xs shadow-lg">
          按 ESC 键紧急退出
        </div>
      )}
    </div>
  );
}

export default App;
