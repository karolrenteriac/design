require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const connectDB = require("./config/db");
const { setIo } = require("./config/io");
const registerSocketHandlers = require("./sockets/socket");

const PORT = process.env.PORT || 5000;

connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

registerSocketHandlers(io);

setIo(io);
app.set("io", io);

server.listen(PORT, () => {
  console.log(`HTTP + Socket.io server running on port ${PORT}`);
});
