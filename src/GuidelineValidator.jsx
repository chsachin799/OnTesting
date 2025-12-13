// src/GuidelineValidator.jsx (Step 3/5 - DYNAMIC READY CHECKLIST)

import React, { useState, useEffect } from 'react'; // 💡 Added useEffect

// --- Utility Components (ValidatorCheckItem - Unchanged) ---
const ValidatorCheckItem = ({ title, statusText, isCompliant, details = null, onToggle }) => (
  <div 
    className="py-3 px-4 border-b border-gray-700 last:border-b-0 flex justify-between items-start cursor-pointer hover:bg-gray-700 transition-colors"
    onClick={onToggle}
  >
    <div className="flex items-center space-x-3">
      <span className={`text-xl ${isCompliant ? 'text-green-500' : 'text-gray-500'}`}>
        {isCompliant ? '✓' : '◯'}
      </span>
      <div>
        <span className="text-sm font-medium text-white">{title}</span>
        {statusText && <p className="text-xs text-gray-400">{statusText}</p>}
        {details && !isCompliant && <p className="text-xs text-red-400 mt-1">Status: {details}</p>}
      </div>
    </div>
    {isCompliant && (
      <span className="text-2xl text-green-500">✓</span>
    )}
  </div>
);


// --- Main Validator Component ---

const GuidelineValidator = ({ onBack }) => {
  // 💡 DYNAMIC CHANGE 1: Use state for rules and loading status
  const [brandChecks, setBrandChecks] = useState([]);
  const [retailerChecks, setRetailerChecks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 💡 DYNAMIC CHANGE 2: Function to toggle compliance status
  const handleToggle = (id, type) => {
    const setter = type === 'brand' ? setBrandChecks : setRetailerChecks;
    const currentChecks = type === 'brand' ? brandChecks : retailerChecks;

    setter(currentChecks.map(check => 
      check.id === id ? { ...check, isCompliant: !check.isCompliant } : check
    ));
    // NOTE: This is where you would call your backend API to save user choices.
  };
  
  // 💡 DYNAMIC CHANGE 3: useEffect simulates fetching rules from the backend
  useEffect(() => {
      // MOCK DATA for structure—REPLACE with fetch('/api/guidelines')
      const mockBrand = [
        { id: 1, title: 'Logo Usage', statusText: 'Current Status', isCompliant: true },
        { id: 2, title: 'Color Palette', statusText: 'Current Status', isCompliant: true },
        // ... (etc.)
      ];
      const mockRetailer = [
        { id: 5, title: 'CTA BUSACK', statusText: 'Text overflow', isCompliant: false, details: 'Violation: Needs 1:1 ratio.' },
        { id: 6, title: 'Text to Issue', statusText: 'Text overflow', isCompliant: false, details: 'Warning: Text ratio > 20%.' },
        // ... (etc.)
      ];

      setTimeout(() => { // Simulate API latency
          setBrandChecks(mockBrand);
          setRetailerChecks(mockRetailer);
          setIsLoading(false);
      }, 500);
  }, []);
  
  // RENDER LOADING STATE
  if (isLoading) {
    return (
      <div className="text-center py-20 text-indigo-400">
        <div className="text-3xl animate-pulse">⚙️ Loading Guideline Rules...</div>
      </div>
    );
  }

  // --- JSX RENDER (Unchanged structure) ---
  return (
    <div className="space-y-6 text-white bg-gray-800 p-6 rounded-xl">
      
      <h2 className="text-3xl font-bold border-b border-gray-700 pb-3">Brandline Validator</h2>
      
      {/* Compliance Summary Bar */}
      <div className="p-3 bg-indigo-900/40 border border-indigo-700 rounded-lg text-sm font-semibold text-center">
        Reviewing 8 Compliance Rules
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 grid grid-cols-12 gap-6">
            
            {/* Brand Guidelines Panel (Col-span 5) */}
            <div className="col-span-5 bg-[#242A40] rounded-xl shadow-lg overflow-hidden border border-gray-700">
              <h3 className="p-4 text-xl font-bold bg-[#3A4363] border-b border-gray-700">Brand Guideline</h3>
              <div className="divide-y divide-gray-700/70">
                {brandChecks.map((check) => (
                  <ValidatorCheckItem 
                    key={check.id} 
                    {...check} 
                    onToggle={() => handleToggle(check.id, 'brand')} 
                  />
                ))}
              </div>
              <div className="p-4 text-center">
                <span className="text-gray-400 text-lg hover:text-indigo-600 cursor-pointer">add more+</span>
              </div>
            </div>

            {/* Retailer Guidelines Panel (Col-span 5) */}
            <div className="col-span-5 bg-[#242A40] rounded-xl shadow-lg overflow-hidden border border-gray-700">
              <h3 className="p-4 text-xl font-bold bg-[#3A4363] border-b border-gray-700">Retailer Guidelines</h3>
              <div className="divide-y divide-gray-700/70">
                {retailerChecks.map((check) => (
                  <ValidatorCheckItem 
                    key={check.id} 
                    {...check} 
                    onToggle={() => handleToggle(check.id, 'retailer')} 
                  />
                ))}
              </div>
              <div className="p-4 text-center">
                <span className="text-gray-400 text-lg hover:text-indigo-600 cursor-pointer">add more+</span>
              </div>
            </div>
            
            {/* Visual Status and Ad Preview (Col-span 2) */}
            <div className="col-span-2 space-y-4 pt-2 flex flex-col items-center">
                <div className="w-full h-32 bg-gray-900 rounded-lg shadow-xl flex items-center justify-center border border-gray-700">
                    <p className="text-xs text-white">Ad Creative Preview</p>
                </div>
            </div>
        </div>
      </div>
      
      {/* FOOTER NAVIGATION */}
      <div className="mt-8 pt-4 border-t border-gray-700 flex justify-end">
        <button 
          onClick={onBack} 
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Finish Review & Back to Editor
        </button>
      </div>
    </div>
  );
};

export default GuidelineValidator;