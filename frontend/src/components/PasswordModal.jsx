import { useState } from 'react';

export default function PasswordModal({ onCorrectPassword, onCancel }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // 正确的密码（可以修改）
  const CORRECT_PASSWORD = '8888';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      onCorrectPassword();
    } else {
      setError('密码错误');
      setPassword('');
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">系统验证</h3>
        <p className="text-sm text-gray-600 mb-4">请输入管理员密码以继续</p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="输入密码"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            autoFocus
          />

          {error && (
            <div className="text-red-500 text-sm mb-4">{error}</div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              确认
            </button>
          </div>
        </form>

        <div className="mt-4 text-xs text-gray-400 text-center">
          提示：默认密码 8888
        </div>
      </div>
    </div>
  );
}
