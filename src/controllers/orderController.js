const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  const order = await Order.create({
    totalPrice: req.body.totalPrice,
    user: req.body.user,
  });

  res.status(201).json({ success: true, data: order });
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json({ success: true, count: orders.length, data: orders });
};

exports.getPopulatedOrders = async (req, res) => {
  // populate syntax examples:
  // await Order.find().populate("user")
  // await Order.findOne({ _id: orderId }).populate({ path: "user", select: "name email" })
  const orders = await Order.find().populate("user");

  res.json({ success: true, count: orders.length, data: orders });
};

exports.getPopulatedOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate({
    path: "user",
    select: "name email",
  });

  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  res.json({ success: true, data: order });
};