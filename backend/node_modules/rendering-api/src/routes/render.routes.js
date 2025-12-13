// services/rendering-api/src/routes/render.routes.js

const express = require('express');
const router = express.Router();
const renderController = require('../controllers/render.controller');

/**
 * The router is exported, and it handles the '/process' suffix.
 */
router.post('/process', renderController.renderAndOptimize);

router.get('/download/:format', renderController.getDownloadLink);

router.get('/download-url/:format', renderController.getDownloadLink); 

// New Route for the actual download action
// When the frontend hits this, it gets the file!


module.exports = router;