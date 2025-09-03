import { createServer } from "node:http";
import next from "next";
import { initIO } from './src/lib/socket-server';
// import { v4 as uuidv4 } from "uuid";

const dev = process.env.NODE_ENV !== 'production';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const hostname = process.env.HOSTNAME || '0.0.0.0'; // mặc định cho prod
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();


app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = initIO(httpServer);

  io.on("connection", (socket) => {
    console.log('socket connected', socket.id);
    socket.on("disconnect", () => {
      console.log("🔥: A user disconnected");
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});