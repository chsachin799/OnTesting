// src/CaptionGenerator.jsx (Step 4/5: Generate & Customize Captions - FINAL FUNCTIONAL CODE)

import React, { useState, useEffect } from 'react';

// --- Utility Components (Unchanged) ---
const CaptionOptionButton = ({ title, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left py-3 px-4 rounded-md transition-colors text-lg font-medium shadow-md ${
      isActive 
        ? 'bg-indigo-700 text-white' 
        : 'bg-gray-600 hover:bg-gray-700 text-gray-200' 
    }`}
  >
    {title}
  </button>
);

const StatusCircle = ({ color }) => (
    <div className={`w-4 h-4 rounded-full shadow-inner ${color}`}></div>
);

// --- Main Caption Generator Component ---

const CaptionGenerator = ({ onNext, onBack }) => {
  const DEFAULT_BRAND_CAPTION = "Protect your brand safety and maximize ROI. This is the official default messaging for all campaigns.";
  
  const [selectedOptionId, setSelectedOptionId] = useState(null); 
  const [captionOptions, setCaptionOptions] = useState([]); 
  const [currentCaptionText, setCurrentCaptionText] = useState(''); 
  const [isLoading, setIsLoading] = useState(true);
  const [isFixing, setIsFixing] = useState(false); 
  
  // 💡 NEW STATE: Tracks the current validation status
  const [validatorStatus, setValidatorStatus] = useState('Checking...'); 

  // Mapping status to colors for the display text
  const statusClasses = {
      'Compliant': 'text-green-400',
      'Minor Issues': 'text-amber-400',
      'Violation': 'text-red-400',
      'Checking...': 'text-gray-400',
  };

  // 💡 FUNCTION: Simulates calling the backend validator API
  const validateCaption = async (text) => {
      if (!text) return setValidatorStatus('No Text');

      setValidatorStatus('Checking...');
      
      // 💡 INTEGRATION POINT: Replace this mock logic with fetch('/api/validate')
      // Rule logic: If text contains 'violation' or 'illegal', it's a Violation.
      // If it's very short, it's a Minor Issue. Otherwise, Compliant.
      
      return new Promise(resolve => {
          setTimeout(() => { // Simulate API latency
              const lowerText = text.toLowerCase();
              if (lowerText.includes('violation') || lowerText.includes('illegal')) {
                  resolve('Violation');
              } else if (text.length < 30) {
                  resolve('Minor Issues');
              } else {
                  resolve('Compliant');
              }
          }, 400); 
      });
  };

  // 💡 EFFECT HOOK: Re-validate whenever the editable text changes
  useEffect(() => {
      // Avoid re-validating during the fixing process
      if (isFixing) return;

      // Only validate after a short delay to prevent constant API calls while typing
      const timeoutId = setTimeout(async () => {
          const status = await validateCaption(currentCaptionText);
          setValidatorStatus(status);
      }, 500);

      return () => clearTimeout(timeoutId); // Cleanup function
  }, [currentCaptionText, isFixing]);

  const handleCaptionSelect = (id, text) => {
    setSelectedOptionId(id);
    setCurrentCaptionText(text); // This triggers the useEffect for validation
  };
  
  const fetchCaptions = () => {
      // ... (fetch captions logic remains the same) ...
      setIsLoading(true);
      
      const mockCaptions = [
          { id: 'opt_1', text: 'Unleash the power of creative intelligence! Our new AI system is built for marketers who demand performance. Click to see your ad score higher! #AI #Marketing #Hackathon', status: 'Minor Issues' },
          { id: 'opt_2', text: 'Discover the secret to 100% compliant ads. Protect your brand safety and maximize ROI with zero effort.', status: 'Compliant' },
          { id: 'opt_3', text: 'This text is deliberately short.', status: 'Minor Issues' },
      ];
      
      const newCaptions = mockCaptions.map((cap, index) => ({
          ...cap,
          id: `${cap.id}_${Date.now()}_${index}`,
      }));

      setTimeout(() => { 
          setCaptionOptions(newCaptions);
          
          if (newCaptions.length > 0) {
              handleCaptionSelect(newCaptions[0].id, newCaptions[0].text);
          }
          setIsLoading(false);
      }, 700);
  };
  
  const handleUseBrandDefault = () => {
      handleCaptionSelect('default', DEFAULT_BRAND_CAPTION);
      console.log("Using Brand Default caption.");
  };

  const handlePreview = () => {
      alert(`Previewing creative on selected platforms (Instagram, TikTok, etc.).\nCurrent Caption: "${currentCaptionText.substring(0, 50)}..."`);
      console.log("Ad Preview initiated.");
  };

  const handleAutoFix = async () => {
      if (isFixing || validatorStatus === 'Compliant') return; 
      
      setIsFixing(true);
      console.log(`Sending current caption for auto-fix.`);

      try {
          // MOCK: Simulate a successful fix from the AI/Compliance Engine
          const correctedText = `✅ [AUTO-FIXED] The previously problematic messaging is now fully compliant: ${currentCaptionText}.`;

          setTimeout(async () => { 
              setCurrentCaptionText(correctedText);
              setIsFixing(false);
              // Re-validate the newly set text immediately
              const newStatus = await validateCaption(correctedText);
              setValidatorStatus(newStatus);
              alert("Caption successfully auto-fixed by AI!");
          }, 1500);

      } catch (error) {
          console.error("Auto-fix API failed:", error);
          setIsFixing(false);
          setValidatorStatus('Manual Fix Needed');
          alert("Auto-fix failed. Please edit manually.");
      }
  };


  useEffect(() => {
      fetchCaptions();
  }, []); 

  // RENDER LOADING STATE
  if (isLoading) {
    return (
      <div className="text-center py-20 text-indigo-400">
        <div className="text-3xl animate-pulse">🧠 Generating AI Captions...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-white bg-gray-800 p-6 rounded-xl">
      
      <h2 className="text-3xl font-bold border-b border-gray-700 pb-3">Generate & customize Captions</h2>

      <div className="grid grid-cols-12 gap-8">
        
        {/* 1. LEFT PANEL: Caption Options (Col-span 5) */}
        <div className="col-span-5 bg-[#3B436B] p-6 rounded-xl shadow-xl space-y-4">
          <h3 className="text-xl font-bold text-white mb-4">Caption Option</h3>
          
          {captionOptions.map((option) => (
            <CaptionOptionButton 
              key={option.id}
              title={`${option.text.substring(0, 45)}...`} 
              isActive={selectedOptionId === option.id} 
              onClick={() => handleCaptionSelect(option.id, option.text)} 
            />
          ))}
          
          <div className="pt-4 space-y-4">
            <CaptionOptionButton title="Generate more Captions" isActive={false} onClick={fetchCaptions} />
            <CaptionOptionButton title="Use Brand Default" isActive={false} onClick={handleUseBrandDefault} />
          </div>
        </div>

        {/* 2. RIGHT PANEL: Caption Validator (Col-span 7) */}
        <div className="col-span-7 bg-[#3B436B] p-6 rounded-xl shadow-xl space-y-4 text-white">
          <h3 className="text-xl font-bold mb-4">Caption Editor & Validator</h3>
          
          <textarea
            className="w-full h-32 p-3 bg-gray-900 border border-gray-700 rounded-lg text-sm text-white resize-none"
            placeholder="Edit your selected caption here..."
            value={currentCaptionText}
            onChange={(e) => setCurrentCaptionText(e.target.value)}
          />

          {/* 💡 DYNAMIC VALIDATOR STATUS DISPLAY */}
          <div className={`text-lg font-medium ${statusClasses[validatorStatus]}`}>
              Validator Status: {validatorStatus}
          </div>
          
          <div className="flex space-x-3 justify-center items-center py-2">
            <StatusCircle color="bg-gray-400" />
            <StatusCircle color="bg-green-500" />
            <StatusCircle color="bg-red-500" />
            <StatusCircle color="bg-gray-400" />
            <StatusCircle color="bg-green-500" />
            <StatusCircle color="bg-red-500" />
            <StatusCircle color="bg-gray-400" />
          </div>

          <div className="text-center py-2">
            <button 
              onClick={handleAutoFix}
              disabled={isFixing || validatorStatus === 'Compliant' || validatorStatus === 'Checking...'}
              className={`font-bold py-2 px-8 rounded-lg transition-colors shadow-md ${
                (isFixing || validatorStatus === 'Compliant' || validatorStatus === 'Checking...')
                  ? 'bg-amber-800 text-white cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-600 text-gray-900'
              }`}
            >
              {isFixing ? 'Auto-Fixing...' : 'Auto-Fix Available'}
            </button>
          </div>
          
          {/* Ad Preview Image */}
          <div className="text-center pt-4">
            <div className="inline-block p-2 bg-gray-900 rounded-lg shadow-xl border-2 border-gray-700">
                <img 
                    src="placeholder_creative_expert.png" 
                    alt="Ad Creative Expert Preview" 
                    className="w-60 h-auto rounded"
                />
            </div>
          </div>

          {/* Preview Button */}
          <div className="pt-4">
            <button 
              onClick={handlePreview}
              className="w-full bg-[#525B8C] hover:bg-[#454E70] text-white font-bold py-3 rounded-lg transition-colors shadow-md"
            >
              Preview on Platforms
            </button>
          </div>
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
          onClick={onNext} 
          className="bg-[#B95B30] hover:bg-[#A3512A] text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Proceed to Posting →
        </button>
      </div>
    </div>
  );
};

export default CaptionGenerator;