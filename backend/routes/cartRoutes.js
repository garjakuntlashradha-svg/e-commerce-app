const express = require("express");

const router = express.Router();

const {
  addToCart,
  getCartItems,
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");


// ADD TO CART
router.post("/", protect, addToCart);


// GET CART ITEMS
router.get("/", protect, getCartItems);

module.exports = router;