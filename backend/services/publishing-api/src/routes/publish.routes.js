// services/publishing-api/src/routes/publish.routes.js

const express = require('express');
const router = express.Router();
const publishController = require('../controllers/publish.controller');

// 1. Initiates the OAuth flow (User grants permission)
router.get('/meta/auth', publishController.initiateMetaAuth); 

// 2. Exchanges authorization code for an access token
router.get('/meta/callback', publishController.handleMetaCallback); 

// 3. Posts the final rendered creative
router.post('/meta/post', publishController.postToMeta); 

// Add routes for TikTok, LinkedIn, etc., similarly...

module.exports = router;