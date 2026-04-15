/**
 * Product Routes - GET /api/products and GET /api/product/:id
 * Falls back to in-memory mock data when MongoDB is unavailable.
 */
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Price = require('../models/Price');
const store = require('../data/inMemoryStore');

// GET /api/products - Fetch all products (with optional ?search= and ?category= filters)
router.get('/', async (req, res) => {
  try {
    const { search = '', category = '' } = req.query;

    let products;

    if (!global.mongoConnected) {
      // ── MOCK MODE ─────────────────────────────────────────────
      const rawProducts = store.findProducts(search, category);
      products = rawProducts.map((product) => {
        const productPrices = store.findPricesByProduct(product._id);
        const lowestPrice = productPrices.length
          ? Math.min(...productPrices.map((p) => p.price))
          : null;
        const avgRating = productPrices.length
          ? parseFloat((productPrices.reduce((s, p) => s + p.rating, 0) / productPrices.length).toFixed(1))
          : null;
        return { ...product, lowestPrice, avgRating, platformCount: productPrices.length };
      });
    } else {
      // ── MONGODB MODE ───────────────────────────────────────────
      let query = {};
      if (search) {
        query = {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { brand: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { tags: { $regex: search, $options: 'i' } },
          ],
        };
      }
      if (category) query.category = { $regex: category, $options: 'i' };

      const dbProducts = await Product.find(query).lean();
      products = await Promise.all(
        dbProducts.map(async (product) => {
          const prices = await Price.find({ productId: product._id }).lean();
          const lowestPrice = prices.length ? Math.min(...prices.map((p) => p.price)) : null;
          const avgRating = prices.length
            ? parseFloat((prices.reduce((s, p) => s + p.rating, 0) / prices.length).toFixed(1))
            : null;
          return { ...product, lowestPrice, avgRating, platformCount: prices.length };
        })
      );
    }

    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/product/:id - Fetch single product details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let product;

    if (!global.mongoConnected) {
      product = store.findProductById(id);
    } else {
      product = await Product.findById(id).lean();
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
