// services/ai-core/src/routes/ai.routes.js

const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai.controller');

/**
 * @route POST /api/v1/ai/suggest-layout
 * Generates layout, font, and color suggestions.
 */
router.post('/suggest-layout', aiController.suggestLayout);

/**
 * @route POST /api/v1/ai/generate-variations
 * Creates 10 modified versions of the current creative state.
 */
router.post('/generate-variations', aiController.generateVariations);
router.post('/generate-caption', aiController.generateCaption);

router.post('/compliance/autofix', aiController.autofixCompliance);

module.exports = router;