// services/project-api/src/routes/project.routes.js

const express = require('express');
const router = express.Router();
const projectController = require('../controllers/project.controller');
// Import ALL necessary controller functions, including the new triggerRendering
const { 
    createProject, 
    getProject, 
    updateProject, 
    getTemplates,
    triggerRendering,
    triggerPublishing,
    getPostAnalytics // <--- CRITICAL FIX: Add the rendering function here
} = require('../controllers/project.controller');

// --- Template Routes (Step 3: Browse trending templates) ---
router.get('/templates', getTemplates); 

// --- Project CRUD Routes (Steps 1 & 2) ---
router.post('/', createProject);       
router.get('/:id', getProject);         
router.put('/:id', updateProject);

// --- Rendering Route (Step 5) ---
// Triggers the external Rendering API (Port 3004) to generate optimized files
router.post('/render/:projectId', triggerRendering);
router.post('/publish', triggerPublishing);
router.get('/:projectId/analytics', getPostAnalytics);
router.get('/assets/list', projectController.getRequiredAssets);
router.post('/:projectId/guidelines/update', projectController.updateGuidelines);
module.exports = router;