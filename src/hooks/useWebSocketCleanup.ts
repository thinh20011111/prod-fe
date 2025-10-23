
import { useEffect, useRef, useCallback, useState } from 'react';

interface WebSocketManager {
  connect: () => void;
  disconnect: () => void;
  isConnected: boolean;
  socket: WebSocket | null;
}

export const useWebSocketCleanup = (url: string): WebSocketManager => {
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout>();
  const [isConnected, setIsConnected] = useState(false);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 3;
  const isManualDisconnect = useRef(false);

  const disconnect = useCallback(() => {
    isManualDisconnect.current = true;
    
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current);
      reconnectTimeout.current = undefined;
    }
    
    if (ws.current && ws.current.readyState !== WebSocket.CLOSED) {
      ws.current.close(1000, 'Manual disconnect');
    }
    
    ws.current = null;
    setIsConnected(false);
    reconnectAttempts.current = 0;
  }, []);

  const connect = useCallback(() => {
    // Prevent multiple connections
    if (ws.current?.readyState === WebSocket.OPEN || ws.current?.readyState === WebSocket.CONNECTING) {
      console.log('WebSocket đã kết nối hoặc đang kết nối');
      return;
    }
    
    // Check if we've exceeded max attempts
    if (reconnectAttempts.current >= maxReconnectAttempts) {
      console.log('Đã đạt giới hạn số lần thử kết nối WebSocket');
      return;
    }
    
    isManualDisconnect.current = false;
    
    // Cleanup existing connection
    if (ws.current && ws.current.readyState !== WebSocket.CLOSED) {
      ws.current.close(1000, 'Preparing new connection');
      ws.current = null;
    }
    
    try {
      ws.current = new WebSocket(url);
      
      ws.current.onopen = () => {
        console.log('WebSocket kết nối thành công');
        setIsConnected(true);
        reconnectAttempts.current = 0; // Reset on successful connection
      };
      
      ws.current.onclose = (event) => {
        console.log('WebSocket đã đóng kết nối', event.code, event.reason);
        setIsConnected(false);
        
        // Only reconnect if not manually disconnected and within retry limits
        if (!isManualDisconnect.current && 
            event.code !== 1000 && 
            reconnectAttempts.current < maxReconnectAttempts) {
          
          reconnectAttempts.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current - 1), 10000); // Exponential backoff, max 10s
          
          reconnectTimeout.current = setTimeout(() => {
            console.log(`Đang thử kết nối lại sau ${delay}ms, lần thử: ${reconnectAttempts.current}`);
            connect();
          }, delay);
        }
      };
      
      ws.current.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
      };
      
    } catch (error) {
      console.error('Lỗi tạo WebSocket connection:', error);
      setIsConnected(false);
    }
  }, [url]);

  // Listen for custom events from App.tsx
  useEffect(() => {
    const handleDisconnect = () => disconnect();
    const handleReconnect = () => {
      if (!isConnected) {
        connect();
      }
    };

    window.addEventListener('websocket-disconnect', handleDisconnect);
    window.addEventListener('websocket-reconnect', handleReconnect);

    return () => {
      window.removeEventListener('websocket-disconnect', handleDisconnect);
      window.removeEventListener('websocket-reconnect', handleReconnect);
    };
  }, [disconnect, connect, isConnected]);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    connect,
    disconnect,
    isConnected,
    socket: ws.current
  };
};
