import MessageBubble from './MessageBubble';
import InputBox from './InputBox';

export default function MessagePanel({ messages, onSendMessage, disguiseMode = true }) {
  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} disguiseMode={disguiseMode} />
        ))}
      </div>
      <InputBox onSend={onSendMessage} disguiseMode={disguiseMode} />
    </div>
  );
}
