// services/asset-api/src/controllers/asset.controller.js

const { uploadToCloudinary } = require('../services/cloudinary.service');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios'); // <-- New Import

const PROJECT_API_ASSET_URL = process.env.PROJECT_API_ASSET_URL;

/**
 * @route POST /api/v1/assets/upload
 * Handles file upload, stores it in Cloudinary, and saves metadata to Project API.
 */
exports.handleUpload = async (req, res) => {
    try {
        // ... (Existing code for file, userId, validation) ...
        const file = req.file; 
        const userId = req.body.userId || 'hackathon-user-default';

        if (!file) { 
            return res.status(400).json({ success: false, message: 'No file provided.' });
        }

        // 1. Upload to Cloudinary (External Service Call)
        const folder = `retail-media/${userId}/product-assets`;
        const uploadResult = await uploadToCloudinary(file.buffer, folder);

        const assetId = uuidv4(); 
        
        const assetData = {
            assetId: assetId,
            userId: userId,
            finalUrl: uploadResult.secure_url, 
            publicId: uploadResult.public_id,
            fileSize: uploadResult.bytes,
            fileType: uploadResult.resource_type,
            width: uploadResult.width,
            height: uploadResult.height
        };

        // 2. Persist Asset Metadata to Project API (Internal Service Call)
        const persistenceResponse = await axios.post(PROJECT_API_ASSET_URL, assetData);

        console.log(`[ASSET UPLOAD] ID: ${assetId} saved to DB successfully.`);

        res.status(200).json({
            success: true,
            message: 'Asset uploaded and saved successfully.',
            data: persistenceResponse.data.data // Return the final DB record
        });
    } catch (error) {
        console.error('Error during upload or persistence:', error.message);
        // Handle failure to save the metadata gracefully
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ 
            success: false, 
            message: 'Failed to upload or persist asset metadata.', 
            error: error.message 
        });
    }
};