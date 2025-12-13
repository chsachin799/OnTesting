// services/validation-api/src/rules/common.rules.js

/**
 * Executes the Guideline Validation process.
 * @param {object} canvasState - The JSON representation of the creative (Konva/Fabric state).
 * @param {string} targetPlatform - e.g., 'INSTAGRAM', 'AMAZON_BANNER'.
 * @param {array} assets - List of assets used (for size and dimension checks).
 * @returns {object} The compliance status and detailed findings.
 */
const executeValidation = async (canvasState, targetPlatform, assets = []) => {
    const findings = [];
    let overallStatus = 'PASS';
    
    // Helper to elevate overall status (FAIL > WARNING > PASS)
    const updateStatus = (newStatus) => {
        if (newStatus === 'FAIL') overallStatus = 'FAIL';
        else if (newStatus === 'WARNING' && overallStatus === 'PASS') overallStatus = 'WARNING';
    };

    // --- Rule 1: Platform-Specific Max File Size Check (e.g., Amazon Banner: < 500 KB) ---
    const MAX_FILE_SIZE_BYTES = 500 * 1024; // 500 KB
    const totalSimulatedSize = 600 * 1024; // Placeholder/Simulation: In reality, this comes from rendering service output

    if (targetPlatform === 'AMAZON_BANNER') {
        if (totalSimulatedSize > MAX_FILE_SIZE_BYTES) {
            findings.push({
                ruleId: 'FILE_SIZE_LIMIT',
                status: 'FAIL',
                message: `Output file size (simulated ${Math.round(totalSimulatedSize / 1024)} KB) exceeds the 500 KB limit for Amazon Banners.`
            });
            updateStatus('FAIL');
        } else {
            findings.push({ ruleId: 'FILE_SIZE_LIMIT', status: 'PASS', message: `Simulated file size is compliant (< 500 KB).` });
        }
    }

    // --- Rule 2: Text-to-Image Ratio (Meta/Facebook 20% rule simulation) ---
    // Count of text elements is a quick, hackathon way to simulate complexity.
    const textElements = canvasState.children ? canvasState.children.filter(e => e.className === 'Text') : [];
    
    if (targetPlatform === 'FACEBOOK' || targetPlatform === 'INSTAGRAM') {
        if (textElements.length > 5) { // Threshold simulation
             findings.push({
                ruleId: 'TEXT_RATIO',
                status: 'WARNING',
                message: `Many text blocks (${textElements.length}). Check text-to-image ratio (should be < 20%) to avoid ad rejection.`
            });
            updateStatus('WARNING');
        } else {
            findings.push({ ruleId: 'TEXT_RATIO', status: 'PASS', message: `Text element count is compliant.` });
        }
    }

    // --- Rule 3: Logo Safe Zone Check (Simulated) ---
    // Check if the logo is too close to the edge of the canvas (40px margin).
    const logoElement = canvasState.children ? canvasState.children.find(e => e.name === 'LOGO_IMAGE') : null;

    if (logoElement && (logoElement.x < 40 || logoElement.y < 40)) {
        findings.push({
            ruleId: 'LOGO_SAFETY',
            status: 'FAIL',
            message: 'Brand logo is too close to the canvas edge (must maintain a 40px margin).'
        });
        updateStatus('FAIL');
    } else if (logoElement) {
         findings.push({ ruleId: 'LOGO_SAFETY', status: 'PASS', message: 'Logo placement is compliant.' });
    }

    // --- Final Result Aggregation ---
    const finalResult = {
        overall: overallStatus,
        details: findings,
        lastValidated: new Date().toISOString()
    };
    
    return finalResult;
};

module.exports = {
    executeValidation
};