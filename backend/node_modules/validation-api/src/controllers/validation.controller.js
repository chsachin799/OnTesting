// services/validation-api/src/controllers/validation.controller.js

const { executeValidation } = require('../rules/common.rules');

/**
 * Executes the Guideline Validation process (Step 7).
 * @param {object} req.body - Contains canvasState, targetPlatform, and asset data.
 */
const checkFontCompliance = async (req, res) => {
    const { fontSize, fontFamily, text } = req.body;

    // Mock Compliance Logic:
    // Rule: Font size must be 12px or larger for readability
    if (fontSize < 12) {
        return res.status(200).json({ 
            success: true,
            isCompliant: false, 
            status: "Violation", 
            message: "Font size is too small for accessibility guidelines (Min 12px)." 
        });
    }

    // Rule: We don't allow comic sans in any brand creatives.
    if (fontFamily.toLowerCase() === 'comic sans ms') {
         return res.status(200).json({ 
            success: true,
            isCompliant: false, 
            status: "Violation", 
            message: "The Comic Sans font is prohibited by brand guidelines." 
        });
    }

    // If all checks pass
    return res.status(200).json({ 
        success: true,
        isCompliant: true, 
        status: "Compliant", 
        message: "Font style and size meet all brand guidelines." 
    });
};

const validateCreative = async (req, res) => {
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

const validateCaption = async (req, res) => {
    const { text } = req.body;

    if (!text || text.length === 0) {
        return res.status(400).json({ success: false, message: "Caption text is required for validation." });
    }
    
    // Mock Compliance Logic:
    // Rule 1: Cannot contain competitor names (e.g., 'Amazon', 'Target')
    if (text.toLowerCase().includes('amazon') || text.toLowerCase().includes('target')) {
        return res.status(200).json({
            success: true,
            validationStatus: "Violation", 
            message: "Caption contains prohibited competitor name."
        });
    }

    // Rule 2: Cannot use ALL CAPS (too aggressive)
    if (text === text.toUpperCase() && text.length > 5) {
        return res.status(200).json({
            success: true,
            validationStatus: "Minor Issues", 
            message: "Avoid using all capital letters (Minor Issues)."
        });
    }

    // If compliant
    return res.status(200).json({
        success: true,
        validationStatus: "Compliant", 
        message: "Caption meets all text compliance guidelines."
    });
};


// FIX: The exports must include ALL public controller methods
module.exports = {
    checkFontCompliance, // <--- NEW EXPORT
    validateCreative,
    validateCaption,    // <--- EXISTING EXPORT (Ensures the rest of the app works)
};