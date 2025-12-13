// services/rendering-api/src/controllers/render.controller.js

const sharp = require('sharp');
const axios = require('axios');
const uuid = require('uuid');
const path = require('path');
// Simulating Cloudinary integration is necessary to upload the final product
// NOTE: For the hackathon, we assume a placeholder URL is returned by a mock service.

// Define standard retailer output formats (Step 5)
const RENDER_FORMATS = [
    { name: 'Instagram_Square', width: 1080, height: 1080, quality: 85, format: 'jpeg' },
    { name: 'Facebook_Banner', width: 1200, height: 628, quality: 80, format: 'jpeg' },
    { name: 'Amazon_Display', width: 300, height: 250, quality: 90, format: 'png' },
];

/**
 * Simulates fetching the final high-res image output from the creative server (frontend)
 * and processes it into multiple optimized formats.
 */
const renderAndOptimize = async (req, res) => { // NOTE: Changed from exports.renderAndOptimize to const
    const { canvasState, targetPlatform, outputFormats } = req.body;
    
    if (!canvasState) {
        return res.status(400).json({ success: false, message: 'Canvas state is required for rendering.' });
    }

    // --- 1. Simulation: Fetch the Base Render ---
    const MOCK_BASE_IMAGE_URL = 'https://picsum.photos/1920/1080';
    
    console.log(`[RENDER] Starting rendering job for platform: ${targetPlatform}`);
    
    let baseImageBuffer;
    try {
        const imageResponse = await axios.get(MOCK_BASE_IMAGE_URL, { responseType: 'arraybuffer' });
        baseImageBuffer = Buffer.from(imageResponse.data);
    } catch (e) {
        console.error('Failed to fetch mock base image:', e.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch base image for processing.' });
    }

    const finalOutputs = [];

    // --- 2. Multi-Format Processing (Sharp) ---
    for (const format of RENDER_FORMATS) {
        try {
            const outputBuffer = await sharp(baseImageBuffer)
                .resize(format.width, format.height, { fit: 'cover' })
                .toFormat(format.format, { quality: format.quality })
                .toBuffer();
            
            // --- 3. Optimization and Output (<500 KB compliance check) ---
            if (outputBuffer.length > 500 * 1024) { 
                console.warn(`[RENDER] ${format.name} exceeded 500 KB limit!`);
            }
            
            // --- 4. Simulation: Upload to Cloudinary/S3 ---
            const outputUrl = `https://cdn.example.com/${uuid.v4()}/${format.name}.${format.format}`;
            
            finalOutputs.push({
                formatName: format.name,
                url: outputUrl,
                width: format.width,
                height: format.height,
                fileSizeKB: (outputBuffer.length / 1024).toFixed(2),
                status: outputBuffer.length > 500 * 1024 ? 'WARNING' : 'SUCCESS'
            });

        } catch (error) {
            console.error(`Error processing ${format.name}:`, error.message);
        }
    }

    res.status(200).json({
        success: true,
        message: 'Multi-format rendering and optimization complete.',
        outputs: finalOutputs
    });
};


const getDownloadLink = async (req, res) => {
    const { format } = req.params;
    
    // In a real application, the rendering process would store the final file 
    // on a CDN (like S3 or Cloudinary) and return the secure, time-limited URL here.
    const PUBLIC_ID = 'retail_creative_final_v1'; 
    const CLOUDINARY_CLOUD_NAME = 'dswxbmlkc';
    // Mock URL generation based on the requested format
    const downloadUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/fl_attachment:creative_download/v1/${PUBLIC_ID}.${format.toLowerCase()}`;

    // Note: If the format is invalid, we return an error.
    if (!['png', 'pdf', 'jpg'].includes(format.toLowerCase())) {
        return res.status(400).json({ 
            success: false, 
            message: `Invalid download format requested: ${format}. Must be PNG, PDF, or JPG.` 
        });
    }

    return res.status(200).json({ 
        success: true,
        downloadUrl: downloadUrl,
        message: `Cloudinary download link generated successfully for ${format.toUpperCase()}.`
    });
};

const serveMockDownload = (req, res) => {
    const { format } = req.params;
    
    // Safety check for path traversal (important for production)
    if (!['png', 'pdf', 'jpg'].includes(format.toLowerCase())) {
        return res.status(400).json({ 
            success: false, 
            message: `Invalid download format requested: ${format}.` 
        });
    }

    // --- CRITICAL CHANGE: Serve the actual file ---
    const filePath = path.join(__dirname, '../assets/creative_placeholder.pdf');
    
    // This forces the browser to download the file instead of opening it.
    res.setHeader('Content-Type', 'application/pdf'); // Adjust based on your placeholder
    res.download(filePath, `RetailMedia_Creative_${format.toUpperCase()}.pdf`, (err) => {
        if (err) {
            console.error('Error serving mock download:', err);
            return res.status(500).send("Could not serve mock file.");
        }
    });
};

// --- CRITICAL FIX: Export both functions to maintain existing API functionality ---
module.exports = {
    renderAndOptimize, // <--- EXPORTING THE EXISTING RENDER FUNCTION
    getDownloadLink,   // <--- EXPORTING THE NEW DOWNLOAD FUNCTION
    serveMockDownload,
};