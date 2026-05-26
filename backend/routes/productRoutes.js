const express = require("express");

const router = express.Router();

const Product = require("../models/Product");


// GET ALL PRODUCTS
router.get("/", async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// ADD PRODUCT
router.post("/", async (req, res) => {

  try {

    const product = new Product({

      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image,
      category: req.body.category,
      stock: req.body.stock,

    });

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    res.json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;