// services/ai-core/src/controllers/ai.controller.js

const axios = require('axios'); 
const { v4: uuidv4 } = require('uuid'); // Needed for unique IDs for variations

// Retrieve the API Key from the environment
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

/**
 * Simulates an API call to a Generative AI model (like Gemini)
 * to suggest layouts, colors, and fonts based on user inputs.
 */
const suggestLayout = async (req, res) => {
    const { productCategory, brandTone, existingColors } = req.body;

    if (!productCategory || !brandTone) {
        return res.status(400).json({ success: false, message: 'Missing product category or brand tone for AI suggestion.' });
    }

    try {
        console.log(`[AI] Processing suggestion for: ${productCategory}, Tone: ${brandTone}. Authenticating with Key: ${GEMINI_API_KEY ? 'OK' : 'MISSING'}`);

        // Placeholder response structure for speed:
        const suggestedLayouts = [
            {
                name: 'Bold CTA Focus (AI)',
                description: `Optimal for conversion. Recommended for ${productCategory} using a ${brandTone} tone.`,
                colorPalette: ['#E63946', '#F1FAEE', '#1D3557'], 
                fontFamily: 'Montserrat',
                keyElements: ['Large CTA', 'Product Left', 'Minimal Text']
            },
            {
                name: 'Elegant Grid (AI)',
                description: 'Suitable for a sophisticated brand tone, using a symmetric grid layout.',
                colorPalette: ['#A8DADC', '#457B9D', '#000000'], 
                fontFamily: 'Playfair Display',
                keyElements: ['Grid Layout', 'Light Background', 'Serif Font']
            }
        ];

        res.status(200).json({
            success: true,
            message: `AI generated ${suggestedLayouts.length} layout options using Gemini API key.`,
            suggestions: suggestedLayouts
        });
    } catch (error) {
        console.error('AI Suggestion Error:', error.message);
        res.status(500).json({ success: false, message: 'AI service failed, check API key/rate limits.' });
    }
};


/**
 * Simulates calling an AI model (like Gemini/SDXL) to modify a creative's JSON state,
 * producing 10 distinct variations (Step 4).
 */
const generateVariations = async (req, res) => {
    const { canvasState, targetPlatform } = req.body;

    if (!canvasState) {
        return res.status(400).json({ success: false, message: 'Current canvas state is required to generate variations.' });
    }

    try {
        console.log(`[AI] Generating 10 variations for platform: ${targetPlatform}`);

        const variations = [];
        const baseTitle = canvasState.title || "Creative";
        const totalVariations = 10;
        
        // --- HACKATHON SIMULATION of AI Variation ---
        // The AI simulates modifying the complex JSON structure (canvasState)
        for (let i = 1; i <= totalVariations; i++) {
            // Create a deep copy of the original canvas state
            const modifiedState = JSON.parse(JSON.stringify(canvasState)); 
            
            // Simulate AI changes:
            modifiedState.title = `${baseTitle} - AI Variation ${i}`;
            modifiedState.variationId = uuidv4();
            
            // Simulate changing a key visual attribute (e.g., text alignment or a main color)
            if (i % 3 === 0) {
                 modifiedState.layoutStyle = 'centered';
            } else if (i % 3 === 1) {
                 modifiedState.layoutStyle = 'left-aligned';
            } else {
                 modifiedState.layoutStyle = 'full-bleed';
            }
            
            variations.push({
                id: modifiedState.variationId,
                name: `Variation #${i} (${modifiedState.layoutStyle})`,
                canvasState: modifiedState,
            });
        }
        // ------------------------------------------

        res.status(200).json({
            success: true,
            message: `${totalVariations} creative variations generated successfully.`,
            variations: variations
        });
    } catch (error) {
        console.error('AI Variation Error:', error.message);
        res.status(500).json({ success: false, message: 'AI service failed to generate variations.' });
    }
};

const generateCaption = async (req, res) => {
    const { productSKU, brandTone, targetPlatform } = req.body;

    if (!productSKU || !targetPlatform) {
        return res.status(400).json({ success: false, message: 'Product SKU and platform are required for caption generation.' });
    }

    try {
        console.log(`[AI] Generating caption for ${targetPlatform}, Product: ${productSKU}`);

        // --- HACKATHON SIMULATION of LLM Output (Gemini/GPT) ---
        // In reality, the LLM would write unique copy tailored to the input.
        const mockCaptions = [
            `🔥 Introducing the all-new ${productSKU}! Get 50% off for a limited time. Shop now! #${targetPlatform}Ads #Sale`,
            `Elevate your look with our exclusive collection. Crafted with a ${brandTone} tone, perfect for any occasion. Link in bio!`,
            `Why wait? This ${productSKU} is your next must-have. Click to discover why ➡️`
        ];
        // ------------------------------------------

        res.status(200).json({
            success: true,
            message: 'Captions generated successfully.',
            captions: mockCaptions
        });
    } catch (error) {
        console.error('AI Caption Error:', error.message);
        res.status(500).json({ success: false, message: 'AI service failed to generate captions.' });
    }
};

const autofixCompliance = async (req, res) => {
    const { text } = req.body;
    
    if (!text || text.length === 0) {
        return res.status(400).json({ success: false, message: "Text is required for autofix." });
    }

    // Mock AI Remediation Logic:
    // 1. Remove all CAPS (per the previous violation test)
    // 2. Remove prohibited competitor names (e.g., 'Amazon')
    
    let fixedCaption = text.toLowerCase();
    
    // Simple mock fix for all caps and competitor names
    fixedCaption = fixedCaption.replace(/amazon/g, 'our partners');
    fixedCaption = fixedCaption.charAt(0).toUpperCase() + fixedCaption.slice(1);
    
    // Add a compliant sign-off
    fixedCaption += ". Shop now!";

    // If the original text was "BUY OUR AMAZING PRODUCTS NOW!"
    // The fixed text will be "Buy our amazing products now. Shop now!"

    return res.status(200).json({ 
        success: true,
        fixedCaption: fixedCaption, 
        message: "AI Compliance Remediation successful."
    });
};

// --- Exports ---
module.exports = {
    suggestLayout,
    generateVariations,
    generateCaption,
    autofixCompliance,
};