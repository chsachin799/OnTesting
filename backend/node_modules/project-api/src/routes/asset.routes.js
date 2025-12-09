// services/project-api/src/routes/asset.routes.js

const express = require('express');
const router = express.Router();
const assetController = require('../controllers/asset.controller');

// Endpoint for the asset-api to save the uploaded file metadata
router.post('/', assetController.createAsset);

// Optional: Endpoint for the frontend to list assets (e.g., in the Asset Library)
router.get('/user/:userId', assetController.getAssetsByUser);

module.exports = router;