// services/analytics-api/src/controllers/analytics.controller.js

/**
 * Simulates fetching historical data (impressions, clicks) from an external
 * platform API (Meta/TikTok Insights) based on the post ID.
 */
exports.getPerformanceData = async (req, res) => {
    const { projectId, platformPostId } = req.params;

    if (!platformPostId) {
        return res.status(400).json({ success: false, message: 'Platform Post ID is required for analytics.' });
    }

    // --- HACKATHON SIMULATION of External API Call ---
    // In reality, you'd use axios to poll the Meta Graph Insights API here.

    // Mock data generation for graph/metrics
    const baseImpressions = 50000;
    const baseCTR = 0.015; // 1.5%

    const mockData = [
        { day: 'Day 1', impressions: baseImpressions, clicks: Math.round(baseImpressions * baseCTR * 0.9) },
        { day: 'Day 2', impressions: baseImpressions * 1.1, clicks: Math.round(baseImpressions * baseCTR * 1.2) },
        { day: 'Day 3', impressions: baseImpressions * 0.95, clicks: Math.round(baseImpressions * baseCTR * 1.05) },
        { day: 'Day 4', impressions: baseImpressions * 1.05, clicks: Math.round(baseImpressions * baseCTR * 1.1) },
    ];
    // ------------------------------------------------

    const totalImpressions = mockData.reduce((sum, d) => sum + d.impressions, 0);
    const totalClicks = mockData.reduce((sum, d) => sum + d.clicks, 0);
    const overallCTR = (totalClicks / totalImpressions * 100).toFixed(2);

    res.status(200).json({
        success: true,
        projectId: projectId,
        platformPostId: platformPostId,
        metrics: {
            totalImpressions: totalImpressions,
            totalClicks: totalClicks,
            overallCTR: `${overallCTR}%`
        },
        graphData: mockData
    });
};