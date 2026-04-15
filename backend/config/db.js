const mongoose = require('mongoose');

/**
 * Connect to MongoDB. Sets global.mongoConnected flag.
 * Non-fatal — if MongoDB is unavailable the server continues in mock-data mode.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 4000, // fail fast if not available
    });
    global.mongoConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    global.mongoConnected = false;
    console.warn(`⚠️  MongoDB unavailable (${error.message.split('\n')[0]})`);
    console.warn('   Running in MOCK DATA mode — all data served from memory.\n');
  }
};

module.exports = connectDB;
