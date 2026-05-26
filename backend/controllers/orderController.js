const Order = require("../models/Order");


// CREATE ORDER
const createOrder = async (req, res) => {
  try {

    const {
      orderItems,
      shippingAddress,
      totalPrice,
    } = req.body;

    const order = await Order.create({
      user: req.user.id,
      orderItems,
      shippingAddress,
      totalPrice,
    });

    res.status(201).json({
      message: "Order Placed Successfully",
      order,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET USER ORDERS
const getMyOrders = async (req, res) => {
  try {

    const orders = await Order.find({
      user: req.user.id,
    }).populate("orderItems.product");

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
};