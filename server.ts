import { createServer } from 'http';
import { Server } from 'socket.io';

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: '*',
  },
});

io.on('connection', (socket) => {
  let username = null;
  const userId = socket.id.slice(0, 4);

  // Listen for username from client
  socket.on('user:connect', (receivedUsername) => {
    username = receivedUsername;
    console.log(`User connected: ${username} (${userId})`);
    io.emit("user:connect", `${username || userId}`);
  });

  socket.on('message', (msg) => {
    console.log('Received message:', msg);
    io.emit('message', `${msg}`);
  });
  socket.on('disconnect', () => {
    console.log('User disconnected:', username || userId);
    io.emit("user:disconnect", `${username || userId}`);
  });
  socket.on("user:typing", () => {
    console.log('User typing:', username || userId);
    io.emit("user:typing", `${username || userId}`);
  });
});

const PORT = 3000;
httpServer.listen(PORT, () => {
  console.log(`Socket.io server running on port ${PORT}`);
});