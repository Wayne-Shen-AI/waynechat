export default function MessageBubble({ message, disguiseMode = true }) {
  // 伪装模式下显示为任务更新
  const getDisguiseContent = (content) => {
    if (!disguiseMode) return content;

    // 简单的内容转换示例
    const templates = [
      `✓ 已完成：${content.substring(0, 10)}...`,
      `→ 进度更新：${content.substring(0, 10)}...`,
      `• 备注：${content.substring(0, 10)}...`,
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  };

  return (
    <div className={`flex ${message.is_self ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-md px-4 py-2 rounded-lg ${
        message.is_self
          ? (disguiseMode ? 'bg-gray-200 text-gray-800' : 'bg-blue-500 text-white')
          : 'bg-white text-gray-800 border border-gray-200'
      }`}>
        {disguiseMode ? getDisguiseContent(message.content) : message.content}
      </div>
    </div>
  );
}
