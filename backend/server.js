/**
 * MarketHub Express Server
 * Supports two modes:
 *   1. MongoDB mode  — when MongoDB is running at MONGO_URI
 *   2. Mock-data mode — in-memory fallback when MongoDB is unavailable
 */
const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Bootstrap: connect to DB first, then start server
(async () => {
  // Attempt MongoDB connection (non-fatal — sets global.mongoConnected)
  await connectDB();

  // Routes (registered AFTER mongoConnected flag is set)
  app.use('/api/products', require('./routes/productRoutes'));
  app.use('/api/product',  require('./routes/productRoutes'));
  app.use('/api/prices',   require('./routes/priceRoutes'));
  app.use('/api/history',  require('./routes/historyRoutes'));
  app.use('/api/reviews',  require('./routes/reviewRoutes'));

  // Health check — shows current data mode
  app.get('/api/health', (req, res) => {
    res.json({
      status:   'ok',
      message:  'MarketHub API is running 🚀',
      dataMode: global.mongoConnected ? 'mongodb' : 'mock-data',
    });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
  });

  // Global error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    const mode = global.mongoConnected ? '🍃 MongoDB' : '📦 Mock Data (in-memory)';
    console.log(`🚀 MarketHub server running on http://localhost:${PORT}`);
    console.log(`   Data source: ${mode}`);
  });
})();
