// services/rendering-api/src/routes/render.routes.js

const express = require('express');
const router = express.Router();
const renderController = require('../controllers/render.controller');

/**
 * The router is exported, and it handles the '/process' suffix.
 */
router.post('/process', renderController.renderAndOptimize);

module.exports = router;