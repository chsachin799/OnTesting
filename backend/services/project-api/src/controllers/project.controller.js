// services/project-api/src/controllers/project.controller.js

const Project = require('../models/Project');
const axios = require('axios');
const mongoose = require('mongoose');

// Define URLs for external microservices (Loaded from .env)
const VALIDATION_API_URL = process.env.VALIDATION_API_URL || 'http://localhost:3002/api/v1/validate/creative';
const AI_CORE_URL = process.env.AI_CORE_URL; 


// --- Function to CREATE a new project (Step 1 start) ---
const createProject = async (req, res) => {
    try {
        const userId = req.body.userId || new mongoose.Types.ObjectId().toString(); 
        
        const newProject = await Project.create({
            userId,
            ...req.body,
            compliance: { overall: 'PENDING', details: [] } 
        });
        res.status(201).json({ success: true, project: newProject });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Error creating project', error: error.message });
    }
};


// --- Function to GET a project for editing (Step 2: Load Editor) ---
const getProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        
        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }
        res.status(200).json({ success: true, project: project });
    } catch (error) {
        console.error('Error fetching project:', error.message);
        res.status(500).json({ success: false, message: 'Error fetching project', error: error.message });
    }
};


// --- Function to UPDATE/SAVE the canvas state (Step 2: Saving & Step 7: Validation) ---
const updateProject = async (req, res) => {
    const projectId = req.params.id;
    const { canvasState, targetPlatform, assets, ...updateData } = req.body; 

    const updatePayload = {
        ...updateData,
        canvasState, 
        updatedAt: Date.now()
    };

    try {
        let validationResult = { overall: 'PENDING', details: [] };

        // 1. Trigger Validation (Microservice Call)
        if (canvasState && targetPlatform) {
            console.log(`[PROJECT] Triggering validation for Project ID: ${projectId}`);
            
            const validationResponse = await axios.post(VALIDATION_API_URL, {
                canvasState,
                targetPlatform,
                assets 
            });
            
            validationResult = validationResponse.data.result;
            updatePayload.compliance = validationResult; 
        }
        
        // 2. Update the Project in MongoDB
        const updatedProject = await Project.findByIdAndUpdate(
            projectId, 
            { $set: updatePayload }, 
            { new: true, runValidators: true } 
        );

        if (!updatedProject) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }
        
        // 3. Return the saved project and the validation report
        res.status(200).json({ 
            success: true, 
            message: 'Project saved and validation complete.',
            project: updatedProject,
            validation: validationResult
        });
    } catch (error) {
        console.error('Error during project update or validation call:', error.message);
        res.status(500).json({ success: false, message: 'Failed to update project or validate creative.', error: error.message });
    }
};


// --- Function to GET all trending templates (Step 3: Browse Templates) ---
const getTemplates = async (req, res) => {
    try {
        const templates = await Project.find({ isTemplate: true })
            .select('title targetPlatform canvasState compliance updatedAt') 
            .limit(20) 
            .sort({ updatedAt: -1 });

        res.status(200).json({ 
            success: true, 
            templates: templates,
            count: templates.length
        });
    } catch (error) {
        console.error('Error fetching templates:', error.message);
        res.status(500).json({ success: false, message: 'Error fetching templates', error: error.message });
    }
};


// --- Function to Trigger AI Suggestions (Step 4: Layout/Color Suggestion) ---
const triggerAISuggestions = async (req, res) => {
    try {
        const { productCategory, brandTone, existingColors } = req.body;

        if (!productCategory) {
            return res.status(400).json({ success: false, message: 'Product category is required for AI suggestions.' });
        }
        
        console.log(`[PROJECT] Proxying request to AI Core: ${AI_CORE_URL}`);

        // Call the external AI Core Microservice (Port 3003)
        const aiResponse = await axios.post(AI_CORE_URL, {
            productCategory,
            brandTone,
            existingColors
        });

        // Forward the response (suggestions) back to the client
        res.status(aiResponse.status).json(aiResponse.data);

    } catch (error) {
        console.error('Error triggering AI suggestions:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI service or process request.', error: error.message });
    }
};

const AI_VARIATION_URL = process.env.AI_VARIATION_URL; // Loaded from .env

// --- Function to Trigger AI Variation Generation (Step 4) ---
const triggerAIVariations = async (req, res) => {
    try {
        const { canvasState, targetPlatform } = req.body;

        if (!canvasState || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Current state and platform are required for variation generation.' });
        }
        
        console.log(`[PROJECT] Proxying variation request to AI Core: ${AI_VARIATION_URL}`);

        // Call the external AI Core Microservice (Port 3003)
        const aiResponse = await axios.post(AI_VARIATION_URL, {
            canvasState,
            targetPlatform
        });

        // Forward the array of 10 variations back to the client
        res.status(aiResponse.status).json(aiResponse.data);

    } catch (error) {
        console.error('Error triggering AI variations:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI variation service or process request.', error: error.message });
    }
};

const RENDERING_API_URL = process.env.RENDERING_API_URL; // Loaded from .env

// --- Function to Trigger Multi-Format Rendering (Step 5) ---
const triggerRendering = async (req, res) => {
    try {
        const { projectId, targetPlatform, canvasState, outputFormats } = req.body;

        if (!canvasState || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Canvas state and platform are required for rendering.' });
        }
        
        console.log(`[PROJECT] Proxying render request to Rendering Core: ${RENDERING_API_URL}`);

        // Call the external Rendering Microservice (Port 3004)
        const renderResponse = await axios.post(RENDERING_API_URL, {
            canvasState,
            targetPlatform,
            outputFormats // Pass desired formats if custom
        });

        // The response contains the list of final URLs and file sizes
        res.status(renderResponse.status).json(renderResponse.data);

    } catch (error) {
        console.error('Error triggering rendering:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to rendering service or process request.', error: error.message });
    }
};

const PUBLISHING_API_URL = process.env.PUBLISHING_API_URL;

// --- Function to Trigger Publishing (Final Step 10) ---
const triggerPublishing = async (req, res) => {
    try {
        // We pass the final image URL and the caption from the frontend/project state
        const { platform, imageUrl, caption, accessToken } = req.body; 

        if (!imageUrl || !accessToken) {
            return res.status(400).json({ success: false, message: 'Image URL and Access Token are required for publishing.' });
        }
        
        console.log(`[PROJECT] Proxying publishing request to Publishing Core for ${platform}`);

        // Call the external Publishing Microservice (Port 3005)
        // NOTE: We hardcode to the Meta URL for simplicity here, but a real app would route dynamically
        const publishResponse = await axios.post(PUBLISHING_API_URL, {
            imageUrl: imageUrl,
            caption: caption,
            pageAccessToken: accessToken // Securely passes the necessary token
        });

        res.status(publishResponse.status).json(publishResponse.data);

    } catch (error) {
        console.error('Error triggering publishing:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to publishing service or post creative.', error: error.message });
    }
};

const AI_CAPTION_URL = process.env.AI_CAPTION_URL;

// --- Function to Trigger Caption Generation (Step 9) ---
const generateCaptions = async (req, res) => {
    try {
        const { productSKU, brandTone, targetPlatform } = req.body;

        if (!productSKU || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Product details are required for caption generation.' });
        }
        
        console.log(`[PROJECT] Proxying caption request to AI Core: ${AI_CAPTION_URL}`);

        // Call the external AI Core Microservice (Port 3003)
        const aiResponse = await axios.post(AI_CAPTION_URL, {
            productSKU,
            brandTone,
            targetPlatform
        });

        // Forward the generated captions back to the client
        res.status(aiResponse.status).json(aiResponse.data);

    } catch (error) {
        console.error('Error triggering caption generation:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI caption service.', error: error.message });
    }
};

// --- Exports ---
module.exports = {
    // Export all functions defined with 'const'
    createProject,
    getProject,
    updateProject,
    getTemplates,
    triggerAISuggestions,
    triggerAIVariations,
    triggerRendering,
    triggerPublishing,
    generateCaptions
};