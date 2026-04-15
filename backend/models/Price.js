const mongoose = require('mongoose');

/**
 * Price Schema - stores current price data per platform for a product
 */
const priceSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  platform: { type: String, required: true }, // e.g., "Amazon", "Flipkart"
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  discount: { type: Number, default: 0 }, // percentage
  url: { type: String, default: '#' },
  inStock: { type: Boolean, default: true },
  deliveryDays: { type: Number, default: 3 },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Price', priceSchema);
