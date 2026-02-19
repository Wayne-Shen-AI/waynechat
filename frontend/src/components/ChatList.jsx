export default function ChatList({ chats, currentChatId, onSelectChat, disguiseMode = true }) {
  // 获取名字首字母作为头像占位符
  const getInitial = (name) => {
    return name ? name.charAt(0) : '?';
  };

  // 伪装模式下的项目名称映射
  const getDisguiseName = (name) => {
    const mapping = {
      '张三': '移动端项目',
      '李四': 'Web平台开发',
      '王五': '数据分析系统',
    };
    return disguiseMode ? (mapping[name] || name) : name;
  };

  return (
    <div className="w-80 bg-white border-r flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-gray-800">
          {disguiseMode ? '📋 项目列表' : '💬 聊天列表'}
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
              currentChatId === chat.id ? 'bg-blue-50' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              {/* 头像或首字母占位符 */}
              {chat.avatar ? (
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full" />
              ) : (
                <div className={`w-12 h-12 rounded-full ${
                  disguiseMode
                    ? 'bg-gradient-to-br from-gray-400 to-gray-600'
                    : 'bg-gradient-to-br from-blue-400 to-blue-600'
                } flex items-center justify-center text-white font-semibold text-lg`}>
                  {disguiseMode ? '📁' : getInitial(chat.name)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-800">{getDisguiseName(chat.name)}</div>
                <div className="text-sm text-gray-500 truncate">
                  {disguiseMode ? '进行中...' : chat.lastMessage}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
