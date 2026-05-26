const express = require("express");

const router = express.Router();

const {
  createOrder,
  getMyOrders,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");


// PLACE ORDER
router.post("/", protect, createOrder);


// GET USER ORDERS
router.get("/", protect, getMyOrders);

module.exports = router;