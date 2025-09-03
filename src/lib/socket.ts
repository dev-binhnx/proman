import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getSocket(auth?: Record<string, unknown>) {
  if (!socket) {
    socket = io(typeof window !== 'undefined' ? undefined : '', {
      // undefined => dùng origin hiện tại (SSR sẽ bỏ qua)
      path: '/socket.io',
      transports: ['websocket'], // ưu tiên websocket
      autoConnect: false,
      withCredentials: true,
      auth, // { token, userId, ... }
    });
  } else if (auth) {
    // update auth nếu cần
    (socket as any).auth = auth;
  }
  return socket!;
}