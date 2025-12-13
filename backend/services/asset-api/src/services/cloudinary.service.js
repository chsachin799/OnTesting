// services/asset-api/src/services/cloudinary.service.js

const cloudinary = require('cloudinary').v2;
const multer = require('multer');

// Configure Cloudinary using environment variables
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Create a custom Multer storage engine to temporarily hold files in memory
const storage = multer.memoryStorage();

// Multer middleware setup
// 'file' is the expected field name from the frontend's form data
const uploadMiddleware = multer({ 
    storage: storage,
    limits: { 
        fileSize: 10 * 1024 * 1024 // Limit file size to 10MB
    }
}).single('file'); 

/**
 * Uploads a file buffer (from Multer) directly to Cloudinary.
 * @param {Buffer} fileBuffer - The file buffer from Multer.
 * @param {string} folder - The destination folder in Cloudinary.
 * @returns {Promise<Object>} Cloudinary upload result object.
 */
const uploadToCloudinary = (fileBuffer, folder) => {
    return new Promise((resolve, reject) => {
        // Use upload_stream for efficiency with buffers
        const uploadStream = cloudinary.uploader.upload_stream(
            { 
                folder: folder,
                resource_type: 'auto', // Auto-detects image, video, or raw
                // You can add initial transformations or optimization flags here 
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );
        // Pipe the buffer into the upload stream
        uploadStream.end(fileBuffer);
    });
};

module.exports = {
    uploadMiddleware,
    uploadToCloudinary,
    // Export cloudinary instance if you need deletion/transformation functions later
    cloudinary 
};