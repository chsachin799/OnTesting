// services/project-api/src/controllers/project.controller.js

const Project = require('../models/Project');
const axios = require('axios');
const mongoose = require('mongoose');

// Define URLs for external microservices (Loaded from .env)
const VALIDATION_API_URL = process.env.VALIDATION_API_URL || 'http://localhost:3002/api/v1/validate/creative';
const AI_CORE_URL = process.env.AI_CORE_URL; 
const AI_VARIATION_URL = process.env.AI_VARIATION_URL;
const RENDERING_API_URL = process.env.RENDERING_API_URL; 
const PUBLISHING_API_URL = process.env.PUBLISHING_API_URL;
const AI_CAPTION_URL = process.env.AI_CAPTION_URL;
const ANALYTICS_API_URL = process.env.ANALYTICS_API_URL; // NEW ANALYTICS URL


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
                canvasState, targetPlatform, assets 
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
            success: true, message: 'Project saved and validation complete.',
            project: updatedProject, validation: validationResult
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
            success: true, templates: templates, count: templates.length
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
        const aiResponse = await axios.post(AI_CORE_URL, {
            productCategory, brandTone, existingColors
        });

        res.status(aiResponse.status).json(aiResponse.data);
    } catch (error) {
        console.error('Error triggering AI suggestions:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI service or process request.', error: error.message });
    }
};


// --- Function to Trigger AI Variation Generation (Step 4) ---
const triggerAIVariations = async (req, res) => {
    try {
        const { canvasState, targetPlatform } = req.body;
        if (!canvasState || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Current state and platform are required for variation generation.' });
        }
        
        console.log(`[PROJECT] Proxying variation request to AI Core: ${AI_VARIATION_URL}`);
        const aiResponse = await axios.post(AI_VARIATION_URL, {
            canvasState, targetPlatform
        });

        res.status(aiResponse.status).json(aiResponse.data);
    } catch (error) {
        console.error('Error triggering AI variations:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI variation service or process request.', error: error.message });
    }
};


// --- Function to Trigger Multi-Format Rendering (Step 5) ---
const triggerRendering = async (req, res) => {
    try {
        const { projectId, targetPlatform, canvasState, outputFormats } = req.body;
        if (!canvasState || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Canvas state and platform are required for rendering.' });
        }
        
        console.log(`[PROJECT] Proxying render request to Rendering Core: ${RENDERING_API_URL}`);
        const renderResponse = await axios.post(RENDERING_API_URL, {
            canvasState, targetPlatform, outputFormats 
        });

        res.status(renderResponse.status).json(renderResponse.data);
    } catch (error) {
        console.error('Error triggering rendering:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to rendering service or process request.', error: error.message });
    }
};


// --- Function to Trigger Publishing (Final Step 10) ---
const triggerPublishing = async (req, res) => {
    // 💡 NOTE: Frontend MUST pass projectId here for persistence
    const { projectId, platform, imageUrl, caption, accessToken } = req.body; 

    try {
        if (!imageUrl || !accessToken || !projectId) {
            return res.status(400).json({ success: false, message: 'Image URL, Access Token, and Project ID are required for publishing.' });
        }
        
        console.log(`[PROJECT] Proxying publishing request to Publishing Core for ${platform}`);

        // Call the external Publishing Microservice (Port 3005)
        const publishResponse = await axios.post(PUBLISHING_API_URL, {
            imageUrl: imageUrl, caption: caption, pageAccessToken: accessToken
        });

        const { postId, platform: publishedPlatform } = publishResponse.data; // Capture the post ID from the response

        // 1. Update the Project model with the successful publish details (NEW LOGIC FOR STEP 11)
        if (postId) {
            await Project.findByIdAndUpdate(projectId, {
                $set: {
                    'publishedDetails.platform': publishedPlatform,
                    'publishedDetails.platformPostId': postId,
                    'publishedDetails.publishedAt': Date.now(),
                }
            });
        }
        
        // 2. Return the success message to the frontend
        res.status(publishResponse.status).json(publishResponse.data);

    } catch (error) {
        console.error('Error triggering publishing:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to publishing service or post creative.', error: error.message });
    }
};


// --- Function to Trigger Caption Generation (Step 9) ---
const generateCaptions = async (req, res) => {
    try {
        const { productSKU, brandTone, targetPlatform } = req.body;
        if (!productSKU || !targetPlatform) {
            return res.status(400).json({ success: false, message: 'Product details are required for caption generation.' });
        }
        
        console.log(`[PROJECT] Proxying caption request to AI Core: ${AI_CAPTION_URL}`);
        const aiResponse = await axios.post(AI_CAPTION_URL, {
            productSKU, brandTone, targetPlatform
        });

        res.status(aiResponse.status).json(aiResponse.data);
    } catch (error) {
        console.error('Error triggering caption generation:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to AI caption service.', error: error.message });
    }
};


// --- Function to Fetch Post-Deployment Analytics (Step 11) ---
const getPostAnalytics = async (req, res) => {
    const { projectId } = req.params;

    try {
        const project = await Project.findById(projectId).select('publishedDetails');

        if (!project || !project.publishedDetails || !project.publishedDetails.platformPostId) {
            return res.status(404).json({ success: false, message: 'Project not found or not yet published.' });
        }

        const platformPostId = project.publishedDetails.platformPostId;
        const analyticsUrl = `${ANALYTICS_API_URL}/${platformPostId}`; // Append Post ID to URL

        console.log(`[PROJECT] Fetching analytics for Post ID ${platformPostId} from: ${analyticsUrl}`);

        // Call the external Analytics Microservice (Port 3006)
        const analyticsResponse = await axios.get(analyticsUrl);

        res.status(analyticsResponse.status).json(analyticsResponse.data);

    } catch (error) {
        console.error('Error fetching analytics:', error.message);
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ success: false, message: 'Failed to connect to analytics service.', error: error.message });
    }
};

const getRequiredAssets = async (req, res) => {
    // In a real app, this would query a dedicated Asset Requirements DB.
    // For now, we return a mock list of required assets.
    const requiredAssets = [
        { id: 1, title: "Brand Logo (Required)", status: "uploaded", icon: "⭐" },
        { id: 2, title: "High-Res Product Photo", status: "pending", icon: "💎" },
        { id: 3, title: "Compliance Text File", status: "pending", icon: "📄" },
    ];
    
    return res.status(200).json({ success: true, assets: requiredAssets });
};

const updateGuidelines = async (req, res) => {
    const { projectId } = req.params;
    const { ruleId, status } = req.body;

    // 1. In a real app, you would use projectId to find the project in MongoDB.
    // 2. You would then update the specific rule (ruleId) in the compliance array
    //    with the new status provided by the user (e.g., 'Acknowledged').

    console.log(`[PROJECT] Manually updating guideline for Project ID: ${projectId}. Rule ${ruleId} set to: ${status}`);

    // Mock successful database update
    return res.status(200).json({ 
        success: true, 
        message: `Guideline ${ruleId} updated to ${status} for project ${projectId}.` 
    });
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
    generateCaptions,
    getPostAnalytics,
    getRequiredAssets,
    updateGuidelines // <--- NEW ANALYTICS EXPORT
};