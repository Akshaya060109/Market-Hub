/**
 * inMemoryStore.js
 * Provides the same data interface as MongoDB routes but uses mock data in-memory.
 * Used automatically when MongoDB is unavailable (global.mongoConnected === false).
 */
const { products, prices, reviews, generatePriceHistory } = require('./mockData');

class InMemoryStore {
  constructor() {
    // Index products by _id for O(1) lookup
    this._products = products;
    this._productMap = {};
    this._pricesByProduct = {};
    this._reviewsByProduct = {};
    this._historyByProduct = {};

    // Build product index
    products.forEach((p) => {
      this._productMap[p._id] = p;
      this._pricesByProduct[p._id] = [];
      this._reviewsByProduct[p._id] = [];
      this._historyByProduct[p._id] = [];
    });

    // Index prices by productId
    prices.forEach((price, i) => {
      if (this._pricesByProduct[price.productId]) {
        this._pricesByProduct[price.productId].push({ ...price, _id: `price_${i}` });
      }
    });

    // Index reviews by productId
    reviews.forEach((review, i) => {
      if (this._reviewsByProduct[review.productId]) {
        this._reviewsByProduct[review.productId].push({ ...review, _id: `review_${i}` });
      }
    });

    // Generate price history for each product (Amazon + Flipkart only for speed)
    products.forEach((p) => {
      const productPrices = prices.filter((pr) => pr.productId === p._id);
      // Pick top 2 platforms for history
      const topPlatforms = productPrices.slice(0, 2);
      topPlatforms.forEach((pr) => {
        const hist = generatePriceHistory(p._id, pr.platform, pr.price);
        this._historyByProduct[p._id].push(...hist);
      });
    });

    console.log(`📦 InMemoryStore initialized: ${products.length} products`);
  }

  /** Search products by query string and/or category */
  findProducts(search = '', category = '') {
    let result = this._products;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    if (category) {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    return result;
  }

  /** Get a single product by its _id string */
  findProductById(id) {
    return this._productMap[id] || null;
  }

  /** Get all prices for a product */
  findPricesByProduct(productId) {
    return this._pricesByProduct[productId] || [];
  }

  /** Get all reviews for a product */
  findReviewsByProduct(productId) {
    return this._reviewsByProduct[productId] || [];
  }

  /** Get all price history entries for a product (optionally filtered by platform) */
  findHistoryByProduct(productId, platform = '') {
    const all = this._historyByProduct[productId] || [];
    if (platform) {
      return all.filter((h) => h.platform.toLowerCase() === platform.toLowerCase());
    }
    return all;
  }
}

// Export singleton instance
module.exports = new InMemoryStore();
