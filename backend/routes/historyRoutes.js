/**
 * History Routes - GET /api/history/:id
 * Returns price history, heatmap data, and AI price predictions.
 * Falls back to in-memory mock data when MongoDB is unavailable.
 */
const express = require('express');
const router = express.Router();
const PriceHistory = require('../models/PriceHistory');
const store = require('../data/inMemoryStore');

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { platform = '' } = req.query;

    let history;

    if (!global.mongoConnected) {
      history = store.findHistoryByProduct(id, platform);
      // Sort by date ascending (in-memory data is already in order, but sort to be safe)
      history = history.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
    } else {
      const filter = { productId: id };
      if (platform) filter.platform = platform;
      history = await PriceHistory.find(filter).sort({ date: 1 }).lean();
    }

    if (!history.length) {
      return res.status(404).json({ success: false, message: 'No price history found' });
    }

    // ── Chart Data: average price per date across platforms ───────
    const chartMap = {};
    history.forEach((h) => {
      const dateStr = new Date(h.date).toISOString().split('T')[0];
      if (!chartMap[dateStr]) chartMap[dateStr] = { total: 0, count: 0 };
      chartMap[dateStr].total += h.price;
      chartMap[dateStr].count += 1;
    });
    const chartData = Object.entries(chartMap).map(([date, val]) => ({
      date,
      price: Math.round(val.total / val.count),
    }));

    // ── Heatmap: group by month and week ─────────────────────────
    const heatmapMap = {};
    history.forEach((h) => {
      const d = new Date(h.date);
      const month = d.toLocaleString('default', { month: 'short' });
      const week  = `W${Math.ceil(d.getDate() / 7)}`;
      const key   = `${month}-${week}`;
      if (!heatmapMap[key]) heatmapMap[key] = { month, week, total: 0, count: 0 };
      heatmapMap[key].total += h.price;
      heatmapMap[key].count += 1;
    });
    const heatmapData = Object.values(heatmapMap).map((v) => ({
      month: v.month,
      week:  v.week,
      avgPrice: Math.round(v.total / v.count),
    }));

    // ── Price Prediction: average of last 30 days ─────────────────
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recent = history.filter((h) => new Date(h.date) >= thirtyDaysAgo);
    const avgRecentPrice = recent.length
      ? Math.round(recent.reduce((s, h) => s + h.price, 0) / recent.length)
      : null;
    const currentPrice = chartData.length ? chartData[chartData.length - 1].price : null;

    let prediction = null;
    if (avgRecentPrice && currentPrice) {
      const trend = currentPrice - avgRecentPrice;
      const predictedPrice = Math.round(currentPrice + trend * 0.5);
      const willDrop = predictedPrice < currentPrice;
      const daysToWait = willDrop ? Math.floor(Math.random() * 7) + 3 : 0;
      prediction = {
        predictedPrice,
        willDrop,
        daysToWait,
        confidence: Math.floor(Math.random() * 20) + 70, // 70–90 %
        message: willDrop
          ? `Price may drop in the next ${daysToWait} days`
          : 'Price is stable or may rise — good time to buy now!',
        recommendation: willDrop ? 'wait' : 'buy',
      };
    }

    // ── Platform-wise chart data ──────────────────────────────────
    const platforms = [...new Set(history.map((h) => h.platform))];
    const platformChartData = {};
    platforms.forEach((pf) => {
      platformChartData[pf] = history
        .filter((h) => h.platform === pf)
        .map((h) => ({ date: new Date(h.date).toISOString().split('T')[0], price: h.price }));
    });

    res.json({
      success: true,
      data: {
        chartData,
        heatmapData,
        prediction,
        platforms,
        platformChartData,
        totalRecords: history.length,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
