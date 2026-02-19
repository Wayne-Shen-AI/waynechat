import { useEffect, useRef, useState } from 'react';

const WS_URL = 'ws://localhost:8000/ws';

export const useWebSocket = () => {
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const ws = useRef(null);
  const reconnectTimeout = useRef(null);

  const connect = () => {
    // 如果已有连接，先关闭
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      console.log('已有活跃连接，跳过重复连接');
      return;
    }

    ws.current = new WebSocket(WS_URL);

    ws.current.onopen = () => {
      console.log('✅ WebSocket 连接已建立');
      setConnected(true);
    };

    ws.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log('📩 收到消息:', message);
      setMessages((prev) => {
        // 防止重复消息（通过消息 ID 去重）
        const exists = prev.some(m => m.id === message.id);
        if (exists) {
          console.log('⚠️ 重复消息，已忽略:', message.id);
          return prev;
        }
        return [...prev, message];
      });
    };

    ws.current.onclose = () => {
      console.log('❌ WebSocket 连接已断开，3秒后重连...');
      setConnected(false);
      // 清除旧的重连定时器
      if (reconnectTimeout.current) {
        clearTimeout(reconnectTimeout.current);
      }
      reconnectTimeout.current = setTimeout(connect, 3000);
    };

    ws.current.onerror = (error) => {
      console.error('❌ WebSocket 错误:', error);
    };
  };

  useEffect(() => {
    connect();

    return () => {
      console.log('🧹 清理 WebSocket 连接');
      // 清除重连定时器
      if (reconnectTimeout.current) {
        clearTimeout(reconnectTimeout.current);
      }
      // 关闭连接
      if (ws.current) {
        ws.current.close();
        ws.current = null;
      }
    };
  }, []);

  return { messages, connected };
};
