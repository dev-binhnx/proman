'use client';
import { useEffect, useRef, useState } from 'react';
import { getSocket } from './socket';

export function useSocket(auth?: Record<string, unknown>) {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(getSocket(auth));

  useEffect(() => {
    const s = socketRef.current;

    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    if (!s.connected) s.connect();

    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);

    return () => {
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      // KHÔNG s.disconnect() nếu bạn muốn giữ kết nối khi chuyển trang
    };
  }, []);

  return { socket: socketRef.current, connected };
}