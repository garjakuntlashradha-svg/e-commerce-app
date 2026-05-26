const Product = require("../models/Product");


// GET ALL PRODUCTS
const getProducts = async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// GET SINGLE PRODUCT
const getProductById = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    res.json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// CREATE PRODUCT
const createProduct = async (req, res) => {

  try {

    const product = new Product(req.body);

    const savedProduct = await product.save();

    res.status(201).json(savedProduct);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


module.exports = {
  getProducts,
  getProductById,
  createProduct,
};