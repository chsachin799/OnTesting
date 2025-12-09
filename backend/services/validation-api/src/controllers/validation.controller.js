// services/validation-api/src/controllers/validation.controller.js

const { executeValidation } = require('../rules/common.rules');

/**
 * Executes the Guideline Validation process (Step 7).
 * @param {object} req.body - Contains canvasState, targetPlatform, and asset data.
 */
exports.validateCreative = async (req, res) => {
    const { canvasState, targetPlatform, assets } = req.body;

    // --- Basic Input Validation ---
    if (!canvasState || !targetPlatform) {
        return res.status(400).json({
            success: false,
            message: 'Missing canvas state or target platform for validation.'
        });
    }

    try {
        // --- Core Business Logic Call ---
        // The rules engine determines the final PASS/FAIL/WARNING status
        const validationResult = await executeValidation(canvasState, targetPlatform, assets);

        // Result will contain overall status (PASS/FAIL) and an array of detailed findings.
        res.status(200).json({
            success: true,
            message: 'Validation complete.',
            result: validationResult
        });
    } catch (error) {
        console.error('Validation execution error:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'An error occurred during rule execution.', 
            error: error.message 
        });
    }
};