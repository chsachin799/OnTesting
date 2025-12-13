// services/project-api/src/routes/ai.routes.js

const express = require('express');
const router = express.Router();

// 💡 FIX: Destructure ALL necessary functions from the controller.
const { 
    triggerAISuggestions,
    triggerAIVariations,
    generateCaptions // <-- ADDED THE MISSING FUNCTION HERE
} = require('../controllers/project.controller'); 

/**
 * @route POST /api/v1/ai/suggest-layout
 * Triggers the external AI Core service to generate layout suggestions.
 */
router.post('/suggest-layout', triggerAISuggestions);

/**
 * @route POST /api/v1/ai/generate-variations
 * Triggers the external AI Core service to create 10 modified versions.
 */
router.post('/generate-variations', triggerAIVariations);
router.post('/generate-caption', generateCaptions);

module.exports = router;