const mongoose = require('mongoose');

/**
 * Product Schema - stores main product information
 */
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, default: '' },
  description: { type: String, default: '' },
  specifications: { type: Map, of: String },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

// Text index for search functionality
productSchema.index({ name: 'text', brand: 'text', category: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
