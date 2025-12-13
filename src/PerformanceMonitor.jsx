// src/PerformanceMonitor.jsx (Step 5/5: Publish and Monitor Performance - FINAL DYNAMIC CHART)

import React, { useState, useEffect } from 'react';

// --- Utility Components (Unchanged) ---

const PublishedCreativeCard = ({ title, status, size, imagePlaceholder }) => (
  <div className="w-40 h-40 bg-gray-700 rounded-lg overflow-hidden relative shadow-lg border border-gray-600 transform transition-transform hover:scale-105 cursor-pointer">
    <div className="h-2/3 bg-gray-900 flex items-center justify-center">
      <img 
        src={imagePlaceholder} 
        alt={title} 
        className="max-h-full max-w-full object-contain" 
      />
    </div>
    <div className="p-2 text-xs text-gray-300">
      <span className="font-semibold block leading-tight">{title}</span>
      <span className="text-[10px] text-gray-400">{size}</span>
    </div>
    <span className="absolute top-1 right-1 bg-green-500 text-[10px] text-white px-2 py-[2px] rounded-full font-bold">
      {status}
    </span>
  </div>
);

const MetricDisplay = ({ title, value, rate, isPositive }) => (
  <div className="p-4 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
    <div className="text-gray-400 text-sm font-medium leading-tight">{title}</div>
    <div className="flex justify-between items-center mt-1">
      <h3 className="text-3xl font-bold text-white">{value}</h3>
      <div className={`text-xl font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'} flex items-center`}>
        {rate}
        <span className="text-xl ml-1">{isPositive ? '⇗' : '⇘'}</span>
      </div>
    </div>
  </div>
);

// --- Graph Point Generator ---
/**
 * Converts an array of scores (0-100) into a valid SVG polyline points string.
 */
const generateGraphPoints = (scores) => {
    if (!scores || scores.length === 0) return "0,100"; // Default to a flat line at the bottom
    const width = 100;
    const height = 100;
    const numPoints = scores.length;

    const points = scores.map((score, index) => {
        // X-coordinate: Distribute points evenly across the width
        const x = (index / (numPoints - 1)) * width; 
        // Y-coordinate: Invert for SVG (0 is top, 100 is bottom). Score of 100 becomes Y=0.
        const y = height - score; 
        return `${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' ');

    return points;
};

// --- Main Performance Monitor Component ---

const PerformanceMonitor = ({ onCreateNewCampaign, onBack }) => {
  const [performanceData, setPerformanceData] = useState({
    impressions: '0',
    ctr: '0.0%',
    ctrPositive: true,
    complianceStatus: 'Loading',
    // 💡 DYNAMIC CHANGE 1: State to hold historical compliance scores (0-100)
    complianceTrend: [], 
  });
  const [isLoading, setIsLoading] = useState(true);

  const publishedAds = [
    { title: 'Instagram post', status: 'Live', size: '1080x1080', imagePlaceholder: 'placeholder_creative_expert.png' },
    { title: 'Tiktok ads', status: 'Live', size: '281x214', imagePlaceholder: 'placeholder_creative_expert.png' },
    { title: 'Facebook Feed', status: 'Live', size: '1200x628', imagePlaceholder: 'placeholder_creative_expert.png' },
    { title: 'Web banners', status: 'Live', size: '1920x400', imagePlaceholder: 'placeholder_creative_expert.png' },
  ];
  
  useEffect(() => {
    const fetchLivePerformance = () => {
      setIsLoading(true);
      setTimeout(() => { 
        setPerformanceData({
          impressions: '12,345',
          ctr: '4.8%',
          ctrPositive: true,
          complianceStatus: 'No Policy Violation Detected',
          // 💡 DYNAMIC CHANGE 2: Mock compliance scores (high scores are better)
          complianceTrend: [90, 85, 95, 75, 80, 92, 98], 
        });
        setIsLoading(false);
      }, 1500); 
    };

    fetchLivePerformance();
  }, []); 

  // --- Action Handlers (Placeholders for integration) ---
  const handlePostAd = () => {
    alert("Ad posted! (Integration point: Send ad creatives to platform APIs)");
  };

  const handleDownload = (format) => {
    alert(`Downloading creative in ${format} format. (Integration point: Backend generates file)`);
  };

  // --- RENDER LOADING STATE ---
  if (isLoading) {
    return (
      <div className="text-center py-20 text-indigo-400">
        <div className="text-3xl animate-pulse">📊 Fetching Real-time Performance Data...</div>
      </div>
    );
  }

  // Generate the points string here using the state data
  const dynamicGraphPoints = generateGraphPoints(performanceData.complianceTrend);

  return (
    <div className="space-y-8 text-white bg-gray-800 p-6 rounded-xl">
      
      <h2 className="text-3xl font-bold border-b border-gray-700 pb-3">Publish and Monitor Performance</h2>

      {/* Success Message */}
      <div className="p-4 bg-green-900/50 border border-green-700 rounded-xl shadow-lg flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🎉</span>
          <p className="text-lg font-bold text-green-400">
            Ads Successfully Published to 3 Platforms! <span className="text-sm ml-3 bg-green-700 px-2 py-1 rounded">Live</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* 1. LEFT PANEL: Published Creatives Grid (Col-span 8) */}
        <div className="col-span-8 space-y-4">
          <h3 className="text-2xl font-bold mb-4">Published Creatives</h3>
          <div className="grid grid-cols-3 gap-4">
            {publishedAds.map((ad, index) => (
              <PublishedCreativeCard key={index} {...ad} />
            ))}
          </div>
        </div>

        {/* 2. RIGHT PANEL: Real-time Performance & Validator (Col-span 4) */}
        <div className="col-span-4 space-y-6">
          <h3 className="text-2xl font-bold">Real-time performance</h3>
          
          <MetricDisplay 
            title="Total Impressions" 
            value={performanceData.impressions} 
            rate={performanceData.ctr} 
            isPositive={performanceData.ctrPositive} 
          />
          <MetricDisplay 
            title="Click-Through Rate" 
            value="CTR" 
            rate={performanceData.ctr} 
            isPositive={performanceData.ctrPositive} 
          /> 

          {/* Post-Policy Validator Box */}
          <div className="p-4 bg-gray-800 rounded-lg shadow-md border border-gray-700 space-y-3">
            <h4 className="text-lg font-semibold text-gray-400">Post-hetam Validator</h4>
            <p className="text-green-500 font-bold flex items-center">
              <span className="text-2xl mr-2">✅</span> {performanceData.complianceStatus}
            </p>
            
            {/* 💡 FINAL DYNAMIC CHART IMPLEMENTATION */}
            <div className="w-full h-32 bg-[#242A40] border border-gray-700 rounded-md p-2 flex items-end">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <polyline 
                        fill="none" 
                        stroke="#10B981" 
                        strokeWidth="3" 
                        points={dynamicGraphPoints} // 💡 DYNAMIC POINTS FROM STATE
                    />
                </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* --- Export & Publish Actions --- */}
      <div className="pt-6 border-t border-gray-700 space-y-4">
        <h3 className="text-2xl font-bold">Export & Publish Actions</h3>
        
        <div className="flex space-x-4 items-stretch">
            <button 
                onClick={handlePostAd}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg shadow-xl"
            >
                Post Ad to Selected Platforms 🚀
            </button>
            
            <button 
                onClick={() => handleDownload('PDF')}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm w-48"
            >
                Download (PDF) 📄
            </button>
            <button 
                onClick={() => handleDownload('Specific Format')}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm w-48"
            >
                Download (Specific Format) 🖼️
            </button>
            <button 
                onClick={() => handleDownload('Platform Suitable')}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm w-48"
            >
                Download (Platform Suitable) ✨
            </button>
        </div>
      </div>

      {/* FOOTER NAVIGATION */}
      <div className="mt-8 pt-4 border-t border-gray-700 flex justify-between">
        <button 
          onClick={onBack} 
          className="bg-[#B95B30] hover:bg-[#A3512A] text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center"
        >
          ← Review and Validate
        </button>
        
        <button 
          onClick={onCreateNewCampaign} 
          className="bg-[#B95B30] hover:bg-[#A3512A] text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Create new campaign
        </button>
      </div>
    </div>
  );
};

export default PerformanceMonitor;