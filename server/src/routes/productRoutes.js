import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/*
  GET ALL PRODUCTS

  GET /api/products
*/
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load products",
      error: error.message,
    });
  }
});

/*
  GET FEATURED PRODUCTS

  GET /api/products/featured
*/
router.get("/featured", async (req, res) => {
  try {
    const products = await Product.find({
      featured: true,
    }).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error("Get featured products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load featured products",
      error: error.message,
    });
  }
});

/*
  GET SINGLE PRODUCT BY SLUG

  GET /api/products/slug/everyday-oversized-tee
*/
router.get("/slug/:slug", async (req, res) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load product",
      error: error.message,
    });
  }
});

/*
  GET SINGLE PRODUCT BY ID

  GET /api/products/id/PRODUCT_ID
*/
router.get("/id/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    console.error("Get product by ID error:", error);

    res.status(500).json({
      success: false,
      message: "Product not found",
      error: error.message,
    });
  }
});

export default router;
