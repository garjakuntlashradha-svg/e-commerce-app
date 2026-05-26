const Cart = require("../models/Cart");


// ADD TO CART
const addToCart = async (req, res) => {
  try {

    const { product, quantity } = req.body;

    const cartItem = await Cart.create({
      user: req.user.id,
      product,
      quantity,
    });

    res.status(201).json({
      message: "Added To Cart",
      cartItem,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET USER CART
const getCartItems = async (req, res) => {
  try {

    const cartItems = await Cart.find({
      user: req.user.id,
    }).populate("product");

    res.status(200).json(cartItems);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addToCart,
  getCartItems,
};