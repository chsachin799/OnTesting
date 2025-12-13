// services/project-api/src/models/Project.js

const mongoose = require('mongoose');

// Schema for detailed compliance results (used in Step 7 Validation)
const ComplianceDetailSchema = new mongoose.Schema({
    ruleId: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['PASS', 'WARNING', 'FAIL'], 
        required: true 
    },
    message: { type: String }
}, { _id: false });

// Schema for the overall compliance status
const ComplianceSchema = new mongoose.Schema({
    overall: { 
        type: String, 
        enum: ['PASS', 'WARNING', 'FAIL', 'PENDING'], 
        default: 'PENDING',
        required: true
    },
    details: [ComplianceDetailSchema], // Array of detailed checks
    lastValidated: { type: Date }
}, { _id: false });


const ProjectSchema = new mongoose.Schema({
    // --- Core Identifiers ---
    userId: { 
        type: String, 
        required: true,
        index: true // Indexing for fast retrieval of 'My Projects'
    },
    title: { 
        type: String, 
        required: true, 
        trim: true, 
        default: 'Untitled Ad Creative' 
    },
    publishedDetails: { // <--- NEW FIELD
        platform: { type: String, enum: ['Meta', 'TikTok', 'LinkedIn', null], default: null },
        platformPostId: { type: String }, // The ID returned by Meta/TikTok API after publishing
        publishedAt: { type: Date }
    },
    // --- Creative State (The core data from Konva.js/Fabric.js) ---
    // Using Mixed allows Mongoose to store the complex, nested JSON structure.
    canvasState: { 
        type: mongoose.Schema.Types.Mixed,
        required: true 
    },

    // --- Asset & Format Information ---
    // Array of MongoDB ObjectIds linking to the Asset documents
    usedAssets: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Asset' 
    }],
    
    targetPlatform: { 
        type: String, 
        enum: ['INSTAGRAM', 'FACEBOOK', 'TIKTOK', 'LINKEDIN', 'PRINT', 'CUSTOM', 'AMAZON_BANNER'], 
        required: true 
    },
    
    // --- Compliance Status (From Step 7 Validation) ---
    compliance: ComplianceSchema,

    // --- Template & AI Fields ---
    isTemplate: { 
        type: Boolean, 
        default: false,
        index: true // Indexing for fast retrieval of templates (Step 3)
    },
    suggestedCaption: { type: String }, // Stores the AI-generated caption (Step 9)
    
}, {
    // Automatically manage createdAt and updatedAt fields
    timestamps: true 
});

module.exports = mongoose.model('Project', ProjectSchema);