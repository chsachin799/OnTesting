// services/asset-api/src/routes/asset.routes.js

const express = require('express');
const router = express.Router();
const assetController = require('../controllers/asset.controller');
const { uploadMiddleware } = require('../services/cloudinary.service'); 

// POST /api/v1/assets/upload
// The uploadMiddleware processes the file BEFORE the controller receives it.
router.post('/upload', uploadMiddleware, assetController.handleUpload);

module.exports = router;