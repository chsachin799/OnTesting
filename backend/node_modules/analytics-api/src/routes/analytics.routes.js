// services/analytics-api/src/routes/analytics.routes.js

const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');

/**
 * @route GET /api/v1/analytics/performance/:platformPostId
 * Fetches impressions, CTR, and time series data for a published creative.
 */
router.get('/performance/:platformPostId', analyticsController.getPerformanceData);

module.exports = router;