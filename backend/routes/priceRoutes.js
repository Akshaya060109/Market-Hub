/**
 * Price Routes - GET /api/prices/:id
 * Returns price comparison across all platforms for a given product.
 * Falls back to in-memory mock data when MongoDB is unavailable.
 */
const express = require('express');
const router = express.Router();
const Price = require('../models/Price');
const store = require('../data/inMemoryStore');

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let prices;

    if (!global.mongoConnected) {
      prices = store.findPricesByProduct(id);
    } else {
      prices = await Price.find({ productId: id }).lean();
    }

    if (!prices.length) {
      return res.status(404).json({ success: false, message: 'No prices found for this product' });
    }

    // Sort ascending by price
    prices.sort((a, b) => a.price - b.price);
    prices[0].isLowest = true;

    const priceValues = prices.map((p) => p.price);
    const stats = {
      lowest:  Math.min(...priceValues),
      highest: Math.max(...priceValues),
      average: Math.round(priceValues.reduce((a, b) => a + b, 0) / priceValues.length),
    };

    res.json({ success: true, data: prices, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
