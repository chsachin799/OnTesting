// services/project-api/src/controllers/asset.controller.js

const Asset = require('../models/Asset'); // Assumes you have the Asset model ready

/**
 * @route POST /api/v1/assets
 * Saves asset metadata received from the asset-api into MongoDB.
 */
exports.createAsset = async (req, res) => {
    try {
        // req.body contains assetId, userId, publicId, url, fileSize, etc.
        const newAsset = await Asset.create(req.body);

        console.log(`[PROJECT] New Asset created: ${newAsset.assetId}`);
        res.status(201).json({ success: true, data: newAsset });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Failed to create asset record.', error: error.message });
    }
};

/**
 * @route GET /api/v1/assets/user/:userId
 * Retrieves assets belonging to a specific user.
 */
exports.getAssetsByUser = async (req, res) => {
    try {
        const assets = await Asset.find({ userId: req.params.userId }).sort({ uploadedAt: -1 });
        res.status(200).json({ success: true, data: assets });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to retrieve assets.', error: error.message });
    }
};