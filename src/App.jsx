// src/App.jsx (FINAL PRODUCTION CODE)

import React, { useState } from 'react';
import AssetUploader from './AssetUploader';        
import CreativeEditor from './CreativeEditor';       
import GuidelineValidator from './GuidelineValidator'; 
import CaptionGenerator from './CaptionGenerator';   
import PerformanceMonitor from './PerformanceMonitor'; 

const App = () => {
  // Start the flow at the Asset Uploader screen (Step 1)
  const [currentStep, setCurrentStep] = useState(1); 

  // Function for general, incremental advancement (e.g., 1->2, 3->4, 4->5)
  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  // HANDLER 1: Skip from Step 2 to Step 4 (Primary Forward Flow)
  const handleSkipToCaptions = () => {
    // If user is on Step 2, jump directly to Step 4.
    if (currentStep === 2) {
        setCurrentStep(4); 
    } else {
        // Fallback
        handleNext(); 
    }
  };

  // HANDLER 2: Skip from Step 4 directly back to Step 2 (Backward Flow Correction)
  const handleSkipBackToEditor = () => {
      if (currentStep === 4) {
          setCurrentStep(2); // Jumps 4 -> 2
      } else {
          // Fallback for standard back
          handleBack();
      }
  };


  // Function to go back to the previous step (Standard: 3->2, 5->4)
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Function to reset the application flow
  const handleCreateNewCampaign = () => {
    setCurrentStep(1); 
    console.log("Starting a New Campaign!");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        // Step 1: AssetUploader (1 -> 2)
        return <AssetUploader onNext={handleNext} />; 

      case 2:
        // Step 2: CreativeEditor
        // onNext = 2 -> 3 (Optional Detour)
        // onSkipToCaptions = 2 -> 4 (Main Flow)
        return <CreativeEditor onNext={handleNext} onBack={handleBack} onSkipToCaptions={handleSkipToCaptions} />;

      case 3:
        // Step 3: GuidelineValidator (3 -> 4)
        return <GuidelineValidator onNext={handleNext} onBack={handleBack} />;

      case 4:
        // Step 4: CaptionGenerator
        // onBack = 4 -> 2 (Skips optional Step 3)
        return <CaptionGenerator onNext={handleNext} onBack={handleSkipBackToEditor} />; 

      case 5:
        // Step 5: PerformanceMonitor (Final Step)
        return <PerformanceMonitor onCreateNewCampaign={handleCreateNewCampaign} onBack={handleBack} />;

      default:
        return (
            <div className="p-10 text-center text-xl text-red-400">
                Application Flow Complete or Invalid Step.
            </div>
        );
    }
  };

  return (
    // Global container maintaining the professional dark theme
    <div className="bg-gray-900 min-h-screen p-8 text-white font-sans">
      <header className="mb-6 flex justify-between items-center border-b border-gray-700 pb-4">
          <h1 className="text-3xl font-extrabold text-indigo-400">
                    Retail Media Creative Tool
          </h1>
          <div className="text-sm font-medium">
              <span className="text-gray-400">Workflow Progress:</span> 
              <span className="text-white ml-2">Step {currentStep} of 5</span>
          </div>
      </header>
      
      <main className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
        {renderStep()}
      </main>
      
      <footer className="mt-8 text-center text-gray-500 text-sm">
{/*         <p>Built for the Hackathon | Generative AI-Powered Creative Builder.</p> */}
      </footer>
    </div>
  );
};

export default App;