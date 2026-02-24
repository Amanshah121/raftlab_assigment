const Order = require("../models/Order");

let io;

exports.setSocket = (socketIo) => {
  io = socketIo;
};

exports.createOrder = async (req, res) => {
  const order = new Order(req.body);
  await order.save();

  simulateOrderStatus(order._id);

  res.json(order);
};

exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("items.menuId");
  res.json(order);
};

// Simulate real-time status
const simulateOrderStatus = async (orderId) => {

  const statuses = [
    "Order Received",
    "Preparing",
    "Out for Delivery",
    "Delivered"
  ];

  let i = 0;

  const interval = setInterval(async () => {

    if (i >= statuses.length) {
      clearInterval(interval);
      return;
    }

    const order = await Order.findById(orderId);
    order.status = statuses[i];
    await order.save();

    io.emit("orderStatusUpdate", order);

    i++;

  }, 5000);

};