// services/validation-api/src/routes/validation.routes.js

const express = require('express');
const router = express.Router();
const validationController = require('../controllers/validation.controller');

/**
 * @route POST /api/v1/validation/creative
 */
router.post('/creative', validationController.validateCreative);

// --- OLD: router.post('/compliance/check-font', ...);
// --- OLD: router.post('/compliance/validate-caption', ...);

// --- NEW: Use a simpler endpoint name and rely on server.js for the prefix
router.post('/check-font', validationController.checkFontCompliance);
router.post('/validate-caption', validationController.validateCaption);

module.exports = router;