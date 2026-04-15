const mongoose = require('mongoose');

/**
 * PriceHistory Schema - stores historical price data for trend/heatmap charts
 */
const priceHistorySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  platform: { type: String, required: true },
  price: { type: Number, required: true },
  date: { type: Date, required: true },
});

module.exports = mongoose.model('PriceHistory', priceHistorySchema);
