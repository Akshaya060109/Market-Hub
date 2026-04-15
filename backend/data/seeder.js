/**
 * Database seeder - Populates MongoDB with mock data
 * Run with: npm run seed  (from root or backend dir)
 * Note: Only needed when MongoDB is running. Without MongoDB,
 *       the server automatically uses in-memory mock data.
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Product     = require('../models/Product');
const Price       = require('../models/Price');
const Review      = require('../models/Review');
const PriceHistory = require('../models/PriceHistory');
const { products, prices, reviews, generatePriceHistory } = require('./mockData');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected');
};

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await Product.deleteMany({});
  await Price.deleteMany({});
  await Review.deleteMany({});
  await PriceHistory.deleteMany({});
  console.log('🗑️  Cleared existing data');

  // Insert products
  const insertedProducts = await Product.insertMany(products);
  console.log(`✅ Inserted ${insertedProducts.length} products`);

  // Map old mock string IDs → new MongoDB ObjectIds
  const productIdMap = {};
  insertedProducts.forEach((p, i) => {
    productIdMap[products[i]._id] = p._id;
  });

  // Insert prices with correct MongoDB ObjectIds
  const mappedPrices = prices.map((p) => ({
    ...p,
    productId: productIdMap[p.productId],
  }));
  await Price.insertMany(mappedPrices);
  console.log(`✅ Inserted ${mappedPrices.length} price records`);

  // Insert reviews with correct MongoDB ObjectIds
  const mappedReviews = reviews.map((r) => ({
    ...r,
    productId: productIdMap[r.productId],
  }));
  await Review.insertMany(mappedReviews);
  console.log(`✅ Inserted ${mappedReviews.length} reviews`);

  // Generate and insert 6-month price history for Amazon + Flipkart per product
  const platformBasePrices = {
    '660100000000000000000001': { Amazon: 18999,  Flipkart: 17999  },
    '660100000000000000000002': { Amazon: 24990,  Flipkart: 25999  },
    '660100000000000000000003': { Amazon: 119900, Flipkart: 117999 },
    '660100000000000000000004': { Amazon: 32999,  Flipkart: 31490  },
    '660100000000000000000005': { Amazon: 139990, Flipkart: 135999 },
    '660100000000000000000006': { Amazon: 109999, Flipkart: 107999 },
    '660100000000000000000007': { Amazon: 64999,  Flipkart: 62999  },
    '660100000000000000000008': { Amazon: 114900, Flipkart: 112999 },
    '660100000000000000000009': { Amazon: 24990,  Flipkart: 25900  },
    '66010000000000000000000a': { Amazon: 229990, Flipkart: 224999 },
  };

  const allHistory = [];
  Object.entries(platformBasePrices).forEach(([oldId, platformPrices]) => {
    const newId = productIdMap[oldId];
    if (!newId) return;
    Object.entries(platformPrices).forEach(([platform, basePrice]) => {
      const hist = generatePriceHistory(newId, platform, basePrice);
      allHistory.push(...hist);
    });
  });

  await PriceHistory.insertMany(allHistory);
  console.log(`✅ Inserted ${allHistory.length} price history records`);

  console.log('\n🎉 Database seeded successfully!');
  console.log(`   ${insertedProducts.length} products | ${mappedPrices.length} prices | ${mappedReviews.length} reviews | ${allHistory.length} history records`);
  process.exit(0);
};

seedData().catch((err) => {
  console.error('❌ Seeding failed:', err.message);
  process.exit(1);
});
