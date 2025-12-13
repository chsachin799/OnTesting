// src/AssetUploader.jsx (Step 1/5: Final Code with File Upload Logic)

import React, { useState, useEffect, useRef } from 'react'; // 💡 Added useRef

// --- Utility Components ---

/**
 * Component for a single asset card.
 */
const AssetCard = ({ id, title, status, icon, onUploadClick }) => (
  <div 
    className="bg-[#242A40] p-6 rounded-xl shadow-lg flex flex-col items-center justify-center space-y-3 w-full h-40 cursor-pointer hover:bg-[#2F3752] transition-colors border border-[#3A4363]"
    onClick={() => onUploadClick(id, title)} // Triggers click action
  >
    
    {/* Icon Container */}
    <div className="text-5xl text-indigo-400 mb-1">
      {icon}
    </div>
    
    {/* Title */}
    <p className="text-lg font-medium text-white text-center leading-tight">{title}</p>
    
    {/* Status */}
    <div className="flex items-center space-x-2 mt-1">
      <span className="text-green-400 text-lg font-bold">
        {status === 'uploaded' ? '✓' : '...'}
      </span>
      <span className="text-sm text-gray-400">
        {status}
      </span>
    </div>
  </div>
);

// --- Main Asset Uploader Component ---

const AssetUploader = ({ onNext }) => {
  const [requiredAssets, setRequiredAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentAssetId, setCurrentAssetId] = useState(null); // Tracks which asset is being uploaded
  
  // 💡 NEW: Ref to target the hidden file input
  const fileInputRef = useRef(null); 

  // MOCK ASSET DATA
  useEffect(() => {
    // ... (Mock data remains the same) ...
    const mockRequiredAssets = [
      { id: 1, title: "Upload Product Image", status: "pending", icon: "📸" },
      { id: 2, title: "Brand Logo", status: "pending", icon: "💎" },
      { id: 3, title: "Fonts and Brandkits", status: "pending", icon: "🅰️+" },
      { id: 4, title: "CTAs and Text", status: "pending", icon: "💾" },
      { id: 5, title: "Template Library", status: "pending", icon: "🗂️" },
      { id: 6, title: "Packshots", status: "pending", icon: "📄" },
    ];

    setTimeout(() => { 
      setRequiredAssets(mockRequiredAssets);
      setIsLoading(false);
    }, 700);
  }, []);
  
  
  // 💡 UPDATED FUNCTION: Handles all clicks (template or upload)
  const handleUploadClick = (assetId, assetTitle) => {
    
    if (assetTitle === 'Template Library') {
        alert("Template Library opened! In a final app, this would be a modal to select a design.");
        // Mark as uploaded to satisfy flow requirement
        setRequiredAssets(prevAssets => 
            prevAssets.map(asset => 
                asset.id === assetId ? { ...asset, status: 'uploaded' } : asset
            )
        );
        return;
    }
    
    // --- STANDARD FILE UPLOAD LOGIC ---
    // 1. Store the ID of the asset being uploaded
    setCurrentAssetId(assetId);
    
    // 2. Programmatically click the hidden file input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // 💡 NEW FUNCTION: Fired when a file is selected via the file manager
  const handleFileSelect = (event) => {
    const file = event.target.files[0];

    if (file && currentAssetId) {
        console.log(`File selected for Asset ID ${currentAssetId}: ${file.name}`);
        
        // INTEGRATION POINT: Here you would call your backend API:
        // const formData = new FormData();
        // formData.append('file', file);
        // formData.append('assetId', currentAssetId);
        // fetch('/api/upload', { method: 'POST', body: formData });
        
        // MOCK: Set status to 'uploaded' immediately for flow progression
        setRequiredAssets(prevAssets => 
            prevAssets.map(asset => 
                asset.id === currentAssetId ? { ...asset, status: 'uploaded' } : asset
            )
        );
        
        // Reset the file input value to allow the user to upload the same file again if needed
        event.target.value = null; 
        setCurrentAssetId(null);
    }
  };

  const allAssetsUploaded = requiredAssets.length > 0 && !requiredAssets.some(a => a.status === 'pending');

  if (isLoading) {
    return (
      <div className="text-center py-20 text-indigo-400">
        <div className="text-3xl animate-pulse">💾 Loading Required Asset List...</div>
      </div>
    );
  }

  return (
    <div className="space-y-10 text-white p-8 bg-gray-900 rounded-2xl">
      
      {/* 💡 NEW: Hidden File Input Element */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        style={{ display: 'none' }} 
        accept="image/*, application/pdf" // Specify accepted file types
      />
      
      <h2 className="text-4xl font-extrabold text-center text-white">
        Step 1: Upload Your Brand Assets
      </h2>
      
      <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
        
        {requiredAssets.map((asset) => (
          <AssetCard 
            key={asset.id} 
            {...asset} 
            onUploadClick={handleUploadClick}
          />
        ))}

      </div>
      
      {/* Proceed Button - Uses derived state to enable/disable */}
      <div className="text-center pt-8">
        <button
          onClick={onNext}
          disabled={!allAssetsUploaded}
          className={`font-bold py-3 px-12 rounded-lg transition-colors text-xl shadow-lg ${
            !allAssetsUploaded 
              ? 'bg-gray-500 text-gray-400 cursor-not-allowed'
              : 'bg-[#B95B30] hover:bg-[#A3512A] text-white'
          }`}
        >
          Proceed to Editor →
        </button>
      </div>
    </div>
  );
};

export default AssetUploader;