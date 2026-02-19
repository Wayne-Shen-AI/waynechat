const API_BASE = 'http://localhost:8000';

export const api = {
  async getStatus() {
    const response = await fetch(`${API_BASE}/api/status`);
    return response.json();
  },

  async sendMessage(chatId, content) {
    const response = await fetch(`${API_BASE}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, content }),
    });
    return response.json();
  },
};
