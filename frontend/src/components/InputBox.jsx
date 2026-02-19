import { useState } from 'react';

export default function InputBox({ onSend, disguiseMode = true }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t bg-white p-4 flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={disguiseMode ? '添加备注或更新...' : '输入消息...'}
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className={`px-6 py-2 rounded-lg ${
          disguiseMode
            ? 'bg-gray-600 hover:bg-gray-700'
            : 'bg-blue-500 hover:bg-blue-600'
        } text-white`}
      >
        {disguiseMode ? '提交' : '发送'}
      </button>
    </form>
  );
}
