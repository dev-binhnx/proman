import type { Server as HTTPServer } from "node:http";
import { Server as IOServer } from "socket.io";
import { getToken } from "next-auth/jwt";

declare global { var __io: IOServer | undefined }
export {};

export function initIO(httpServer: HTTPServer) {
  if (global.__io) return global.__io;

  const io = new IOServer(httpServer, {
    path: "/socket.io",
    transports: ['websocket'],
    cors: { origin: true, credentials: true },
  });

  // ✅ middleware xác thực bằng cookie NextAuth
  io.use(async (socket, next) => {
    try {
      const cookie = socket.request.headers.cookie ?? "";
      // Tạo Request giả để getToken đọc cookie
      const req = new Request(process.env.AUTH_URL!, { headers: { cookie } });
      const token = await getToken({ req, secret: process.env.AUTH_SECRET });
      console.log("socket token", token);
      // if (!token) return next(new Error("Unauthorized"));
      // // Gắn user cho socket
      // socket.data.user = {
      //   id: token.sub,
      //   name: token.name,
      //   email: token.email,
      // };

      // // (tuỳ chọn) auto-join theo role do client gửi
      // const role = (socket.handshake.auth as any)?.role;
      // if (role) socket.join(`role:${role}`);

      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    console.log("socket connected", socket.id);

    // auto-join theo auth (nếu gửi role/rooms từ client)
    const auth = socket.handshake.auth || {};
    if (auth?.role) socket.join(`role:${auth.role}`);
    if (Array.isArray(auth?.rooms)) auth.rooms.forEach((r: string) => socket.join(r));

    // join/leave thủ công
    socket.on("join", (room: string) => room && socket.join(room));
    socket.on("leave", (room: string) => room && socket.leave(room));

    socket.on("disconnect", () => console.log("socket disconnected", socket.id));
  });

  global.__io = io;
  return io;
}

export function getIO() { return global.__io ?? null; }