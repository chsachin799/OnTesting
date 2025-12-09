// services/validation-api/src/routes/validation.routes.js

const express = require('express');
const router = express.Router();
const validationController = require('../controllers/validation.controller');

/**
 * @route POST /api/v1/validate/creative
 * Receives the current canvas state and checks it against retailer rules.
 */
router.post('/creative', validationController.validateCreative);

module.exports = router;