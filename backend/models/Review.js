const mongoose = require('mongoose');

/**
 * Review Schema - stores aggregated user reviews per platform
 */
const reviewSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  platform: { type: String, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, default: 0 },
  pros: [String],
  cons: [String],
  summary: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Review', reviewSchema);
