/**
 * Review Routes - GET /api/reviews/:id
 * Returns aggregated reviews and AI-like product summary.
 * Falls back to in-memory mock data when MongoDB is unavailable.
 */
const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const store = require('../data/inMemoryStore');

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let revs;

    if (!global.mongoConnected) {
      revs = store.findReviewsByProduct(id);
    } else {
      revs = await Review.find({ productId: id }).lean();
    }

    if (!revs.length) {
      return res.status(404).json({ success: false, message: 'No reviews found' });
    }

    // Weighted combined rating
    const totalRating  = revs.reduce((s, r) => s + r.rating * r.reviewCount, 0);
    const totalReviews = revs.reduce((s, r) => s + r.reviewCount, 0);
    const combinedRating = parseFloat((totalRating / totalReviews).toFixed(1));

    // Aggregate unique pros and cons
    const allPros = [...new Set(revs.flatMap((r) => r.pros || []))];
    const allCons = [...new Set(revs.flatMap((r) => r.cons || []))];

    // Best summary = from highest-review-count platform
    const bestReview = [...revs].sort((a, b) => b.reviewCount - a.reviewCount)[0];

    const aiSummary = {
      pros:           allPros.slice(0, 5),
      cons:           allCons.slice(0, 4),
      verdict:        bestReview.summary,
      combinedRating,
      totalReviews,
      platforms: revs.map((r) => ({
        platform:    r.platform,
        rating:      r.rating,
        reviewCount: r.reviewCount,
      })),
    };

    res.json({ success: true, data: aiSummary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
