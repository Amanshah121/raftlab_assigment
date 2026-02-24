const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");

const connectDB = require("./config/db");
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { setSocket } = require("./controllers/orderController");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/menu", menuRoutes);
app.use("/api/order", orderRoutes);

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "*"
  }
});

setSocket(io);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});