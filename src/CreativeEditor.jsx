// src/CreativeEditor.jsx (Step 2/5: FINAL STABILIZED CODE WITH SAFE ZONE CHECK)

import React, { useState } from 'react'; 
import { Stage, Layer, Rect, Text } from 'react-konva'; 

// --- Utility Components ---

const ControlButton = ({ title, icon, isActive, action }) => (
  <button 
    onClick={action}
    className={`w-full text-left py-3 px-4 rounded-lg flex items-center space-x-3 transition-colors text-sm ${
      isActive 
        ? 'bg-indigo-700/80 text-white font-semibold' 
        : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'
    }`}
  >
    <span className="text-xl">{icon}</span>
    <span>{title}</span>
  </button>
);

/**
 * EditorCanvasKonva: Renders canvas elements, dynamically shows/hides the grid, and checks safe zone.
 */
// 💡 UPDATED: Now receives onElementDrag for Safe Zone check
const EditorCanvasKonva = ({ elements, isGridVisible, onElementDrag }) => { 
  // 💡 NEW SIZE: Increased for better usability
  const [stageSize] = useState({ width: 750, height: 500 }); 
  const SAFE_ZONE_MARGIN = 30; // Margin from edge of canvas

  const handleDragEnd = (e) => {
    // Passes the dropped element data to the parent component for compliance checking
    onElementDrag({
      x: e.target.x(),
      y: e.target.y(),
      width: e.target.width(),
      height: e.target.height(),
    });
  };

  const drawGrid = (layer) => {
    // ... (Grid drawing logic remains the same) ...
    const gridSize = 50; 
    const strokeColor = '#3A4363';

    if (isGridVisible) {
      for (let x = 0; x < stageSize.width; x += gridSize) {
        layer.add(new Rect({
          x: x, y: 0, width: 0.5, height: stageSize.height, fill: strokeColor, listening: false
        }));
      }
      for (let y = 0; y < stageSize.height; y += gridSize) {
        layer.add(new Rect({
          x: 0, y: y, width: stageSize.width, height: 0.5, fill: strokeColor, listening: false
        }));
      }
    }
  };

  return (
    <div
      className="bg-red-900 flex items-center justify-center relative rounded-xl border-2 border-dashed border-yellow-600 shadow-xl"
      // 💡 NEW SIZE APPLIED VIA STYLE
      style={{ width: stageSize.width, height: stageSize.height, backgroundImage: `url('placeholder_creative_expert.png')`, backgroundSize: 'cover' }}
    >
      <Stage width={stageSize.width} height={stageSize.height}>
        <Layer ref={ref => { if (ref) { ref.removeChildren(); drawGrid(ref); ref.batchDraw(); } }}>
          {/* RETAILER SAFE ZONE (STATIC VISUAL) */}
          <Rect 
            x={SAFE_ZONE_MARGIN} 
            y={SAFE_ZONE_MARGIN} 
            width={stageSize.width - (SAFE_ZONE_MARGIN * 2)} 
            height={stageSize.height - (SAFE_ZONE_MARGIN * 2)} 
            stroke={'#FBBF24'} 
            strokeWidth={2} 
            dash={[10, 5]} 
            listening={false} 
          />
          
          {elements.map((el) => (
            // Only text elements are draggable for simplicity
            <Text 
                key={el.id} 
                {...el} 
                onDragEnd={handleDragEnd} 
                draggable={true} // Ensure text is draggable for testing dragEnd
                width={stageSize.width} 
            />
          ))}
        </Layer>
      </Stage>
      <div className="absolute bottom-4 right-4 bg-yellow-600 text-xs px-3 py-1 rounded font-bold text-gray-900">
        RETAILER SAFE ZONE
      </div>
    </div>
  );
};


// --- Auto Generate Modal Component (Unchanged) ---
const AutoGenerateModal = ({ isOpen, onClose, onImport }) => { 
  if (!isOpen) return null;
  
  // ... (Modal logic and JSX remains the same) ...
  const generatedAds = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `AI Ad ${i + 1}`, 
    status: 'Compliant', 
    type: i % 2 === 0 ? 'Instagram Post' : 'Web Banner',
    canvasData: {
        id: 'text1',
        type: 'text',
        text: i % 2 === 0 ? 'AI CREATIVE POWER' : 'FAST RESULTS NOW',
        color: i % 2 === 0 ? '#FF0000' : '#00FF00',
        fontSize: 36 + (i * 2),
    }
  }));
  
  const handleImport = () => {
      const selectedData = generatedAds.slice(0, 3).map(ad => ad.canvasData);
      onImport(selectedData); 
      onClose();
  };
  
  const AdPreviewCard = ({ ad }) => (
    <div className="w-40 h-40 bg-gray-700 rounded-lg overflow-hidden relative border border-gray-600 transform transition-transform hover:scale-105 cursor-pointer">
      <div className="h-3/4 bg-gray-900 flex items-center justify-center text-xs text-gray-500">{ad.title}</div>
      <div className="p-1 text-center text-xs text-gray-300">{ad.type}</div>
      <span className={`absolute top-1 right-1 px-2 py-[2px] rounded-full text-[10px] font-bold bg-green-600 text-white`}>{ad.status}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-8 rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
        <h3 className="text-2xl font-bold border-b border-gray-700 pb-3">10 Auto-Generated Ads (100% Compliant)</h3>
        <div className="grid grid-cols-5 gap-4">
          {generatedAds.map((ad, index) => (<AdPreviewCard key={index} ad={ad} />))}
        </div>
        <div className="flex justify-end space-x-4 border-t border-gray-700 pt-4">
          <button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors">
            Skip and Preview Later
          </button>
          <button onClick={handleImport} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors">
            Import 3 Selected Ads
          </button>
        </div>
      </div>
    </div>
  );
};


// --- Main Creative Editor Component ---

const CreativeEditor = ({ onNext, onBack, onSkipToCaptions }) => { 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isValidatorOn, setIsValidatorOn] = useState(true);
  
  const [activeTool, setActiveTool] = useState('Canvas'); 
  const [isGridVisible, setIsGridVisible] = useState(false); 
  
  const [canvasElements, setCanvasElements] = useState([
      { id: 'text1', type: 'text', text: 'CREATIVE MARKETING EXPERT', fontSize: 32, fill: '#FFFFFF', x: 325, y: 150, draggable: true, align: 'center' }
  ]);
  
  const [aiPrompt, setAiPrompt] = useState(''); 
  
  // 💡 NEW STATE: To hold dynamic compliance rules
  const [validatorChecks, setValidatorChecks] = useState([
    { title: 'Approved color palette', status: 'Approved', isCompliant: true },
    { title: 'Font compliance', status: 'Issue', isCompliant: false },
    { title: 'Safe Zone Margin', status: 'Compliant', isCompliant: true }, // Add Safe Zone check here
  ]);
  
  // --- DYNAMIC FUNCTIONS ---
  
  // 💡 NEW FUNCTION: Checks the position of the dragged element against the Safe Zone
  const checkSafeZoneCompliance = (elementData) => {
    // Based on the new stage size (750x500) and margin (30px)
    const MAX_X = 750 - 30;
    const MAX_Y = 500 - 30;
    const MIN_X = 30;
    const MIN_Y = 30;

    // Check if the element's position (x, y) is outside the boundaries
    const isViolation = elementData.x < MIN_X || elementData.y < MIN_Y || elementData.x > MAX_X || elementData.y > MAX_Y;

    console.log(`Safe Zone Check: Element at (${elementData.x}, ${elementData.y}). Violation: ${isViolation}`);

    // Update the Safe Zone check status
    setValidatorChecks(prevChecks => 
        prevChecks.map(check => {
            if (check.title === 'Safe Zone Margin') {
                return { 
                    ...check, 
                    isCompliant: !isViolation,
                    status: isViolation ? 'Violation - Too close to edge' : 'Compliant',
                };
            }
            return check;
        })
    );
  };
  
  // 💡 UPDATED FUNCTION: Triggers when element finishes dragging on canvas
  const handleElementDrag = (elementData) => {
      // 1. Immediately run the Safe Zone check
      checkSafeZoneCompliance(elementData);
      
      // 2. In a real app, you would also trigger a full backend compliance check here
      // checkCompliance(canvasElements); 
  };
  
  // ... (Other functions like handleImportAds, handleToolAction, handleGenerateFromPrompt remain the same) ...

  const handleImportAds = (importedData) => {
      if (importedData.length > 0) {
          setCanvasElements([{ 
              ...importedData[0],
              x: 325, 
              y: 150, 
              draggable: true, 
              align: 'center'
          }]);
      }
      console.log('Canvas updated with AI generated data.');
  };

  const handleToolAction = (toolName) => {
      setActiveTool(toolName); 
      
      if (toolName === 'Transform') {
          setCanvasElements(prevElements => {
              return prevElements.map(el => 
                  el.id === 'text1' ? { ...el, fontSize: el.fontSize + 4 } : el
              );
          });
      } else if (toolName === 'Grids') {
          setIsGridVisible(prev => !prev);
      } else if (toolName === 'Layout') {
          alert('Layout Panel opened. (Front-end only action)');
      }
  };

  const handleGenerateFromPrompt = async () => {
    if (!aiPrompt) return;
    
    // ... (Prompt generation logic remains the same) ...
    console.log(`Sending prompt to AI: ${aiPrompt}`);
    
    try {
        const responseData = { 
            elements: [{ 
                id: 'text1', 
                type: 'text', 
                text: `AI: ${aiPrompt.substring(0, 20)}...`, 
                fontSize: 48, 
                fill: '#FBBF24', 
                x: 325, 
                y: 150, 
                draggable: true, 
                align: 'center'
            }]
        };

        if (responseData && responseData.elements.length > 0) {
            setCanvasElements(responseData.elements);
            setAiPrompt(''); 
            console.log("Canvas updated with prompt response.");
        }
    } catch (error) {
        console.error("AI Generation failed:", error);
    }
  };


  // --- Compliance Status Logic (Mock Data) ---
  // Derive status from the checks (for the traffic lights and message box)
  const isCompliant = validatorChecks.every(check => check.isCompliant);
  const currentComplianceStatus = isCompliant ? 'Compliant' : validatorChecks.some(check => check.status.includes('Violation')) ? 'Violation' : 'Warning';
  
  const statusColors = {
    'Compliant': 'bg-green-600',
    'Warning': 'bg-yellow-600',
    'Violation': 'bg-red-600',
  };

  const statusMessage = {
    'Compliant': 'All Guidelines Met! Creative is safe to publish.',
    'Warning': 'Minor Issues: Review warnings before proceeding.',
    'Violation': 'CRITICAL: Fix all violations before publishing.',
  };
  
  const statusTextColor = {
    'Compliant': 'text-green-400',
    'Warning': 'text-yellow-400',
    'Violation': 'text-red-400',
  };


  // --- JSX RENDER ---
  return (
    <div className="space-y-6 text-white">
      <header className="flex justify-between items-center border-b border-gray-700 pb-3">
        <h2 className="text-2xl font-semibold">Step 2/5: Customize & Brand Assets</h2>
        <div className="text-sm text-gray-400">
          <span className={`${statusColors[currentComplianceStatus].replace('bg', 'bg-opacity-50 border border-')}`} 
                style={{ backgroundColor: statusColors[currentComplianceStatus] }}>
            {currentComplianceStatus} Status
          </span>
        </div>
      </header>
      
      <div className="grid grid-cols-12 gap-6">
        
        {/* 1. LEFT PANEL: Controls (Col-span 2) */}
        <div className="col-span-2 space-y-4">
            <div className="bg-[#242A40] rounded-xl p-4 space-y-2 shadow-xl">
                {/* CONTROLS: Wired to handleToolAction and activeTool state */}
                <ControlButton title="Canvas" icon="🖼️" isActive={activeTool === 'Canvas'} action={() => handleToolAction('Canvas')} />
                <ControlButton title="Removal" icon="✂️" isActive={activeTool === 'Removal'} action={() => handleToolAction('Removal')} />
                <ControlButton title="Layout" icon="📐" isActive={activeTool === 'Layout'} action={() => handleToolAction('Layout')} />
                <ControlButton title="Grids" icon="⌗" isActive={activeTool === 'Grids'} action={() => handleToolAction('Grids')} />
                <ControlButton title="Branding" icon="✨" isActive={activeTool === 'Branding'} action={() => handleToolAction('Branding')} />
                <ControlButton title="Transform" icon="🔄" isActive={activeTool === 'Transform'} action={() => handleToolAction('Transform')} />
                
                <button 
                    onClick={() => setIsModalOpen(true)} 
                    className="w-full text-center mt-3 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition-colors text-sm"
                >
                    Generate 10 Auto ads
                </button>
            </div>
        </div>

        {/* 2. CENTER PANEL: AI Prompt & Canvas (Col-span 7) */}
        <div className="col-span-7 space-y-4">
            <div className="bg-[#242A40] rounded-xl p-3 shadow-xl">
                {/* AI PROMPT INPUT */}
                <input 
                    type="text" 
                    placeholder="AI prompt for layout, style, or suggestions" 
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-sm text-white" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                />
                <button 
                    onClick={handleGenerateFromPrompt}
                    className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                    disabled={!aiPrompt}
                >
                    Apply Prompt & Generate
                </button>
            </div>
            {/* CANVAS: Now receives drag handler */}
            <EditorCanvasKonva 
                elements={canvasElements} 
                isGridVisible={isGridVisible}
                onElementDrag={handleElementDrag} // 💡 NEW HANDLER CONNECTED
            /> 
        </div>

        {/* 3. RIGHT PANEL: Guideline Validator (Col-span 3) */}
        <div className="col-span-3 space-y-4 p-4 bg-[#242A40] rounded-xl shadow-xl">
            <h3 className="text-lg font-medium border-b border-gray-700 pb-2">Guideline Validator</h3>
            
            {/* Toggle Switch */}
            <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-sm font-semibold">On</span>
                <button 
                    onClick={() => setIsValidatorOn(!isValidatorOn)}
                    className={`relative inline-flex items-center h-6 w-11 rounded-full transition-colors ${isValidatorOn ? 'bg-indigo-600' : 'bg-gray-500'}`}
                >
                    <span
                        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isValidatorOn ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                </button>
            </div>
            
            <h4 className="text-sm font-semibold text-gray-400">Guideline Review</h4>
            
            {/* Review Checklist */}
            <div className="space-y-2 pb-4 border-b border-gray-700">
                {validatorChecks.map((check, index) => (
                    <div key={index} className="flex items-center space-x-2">
                        <span className={`text-xl ${check.isCompliant ? 'text-green-500' : 'text-red-500'}`}>
                            {check.isCompliant ? '✓' : '☐'}
                        </span>
                        {/* 💡 Displaying status text next to the title */}
                        <span className="text-sm">{check.title}: 
                            <span className={`ml-1 font-medium ${check.isCompliant ? 'text-green-400' : 'text-red-400'}`}>
                                {check.status}
                            </span>
                        </span>
                    </div>
                ))}
            </div>

            {/* Validator Lights */}
            <div className="flex justify-center space-x-2 py-2">
                <div className={`w-5 h-5 rounded-full ${currentComplianceStatus === 'Compliant' ? statusColors['Compliant'] + ' shadow-green-500' : 'bg-gray-700'}`}></div>
                <div className={`w-5 h-5 rounded-full ${currentComplianceStatus === 'Warning' ? statusColors['Warning'] + ' shadow-yellow-500' : 'bg-gray-700'}`}></div>
                <div className={`w-5 h-5 rounded-full ${currentComplianceStatus === 'Violation' ? statusColors['Violation'] + ' shadow-red-500' : 'bg-gray-700'}`}></div>
            </div>

            {/* Status Message Box */}
            <div className={`p-3 rounded-lg border ${statusColors[currentComplianceStatus].replace('bg', 'border')}`}>
                <p className={`text-xs font-semibold ${statusTextColor[currentComplianceStatus]}`}>{currentComplianceStatus} Status:</p>
                <p className="text-xs text-gray-400">{statusMessage[currentComplianceStatus]}</p>
            </div>

            <button 
                onClick={onNext} 
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 rounded transition-colors text-sm mt-4"
            >
                Add more guideline+
            </button>
            
            <div className="mt-4 p-2 bg-gray-700 rounded text-xs text-center text-gray-300">
                Current Creative Dimensions: 750 x 500
            </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Output Review & Posting */}
      <div className="bg-gray-800 rounded-xl p-5 shadow-2xl mt-6 space-y-4">
        <h3 className="text-xl font-semibold mb-4">Output Review & Posting</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {['Instagram post', 'Facebook post', 'Tiktok ads', 'Web banners'].map((title, index) => (
            <div key={index} className="flex-shrink-0 w-40 h-40 bg-gray-700 rounded-lg overflow-hidden relative border border-gray-600">
              <div className="h-3/4 bg-gray-900 flex items-center justify-center text-xs text-gray-500">IMAGE NOT INCLUDED</div>
              <div className="p-1 text-center text-xs text-gray-300">{title}</div>
              <span className="absolute top-1 right-1 bg-green-500 text-[10px] text-white px-2 py-[2px] rounded-full">New</span>
            </div>
          ))}
        </div>
        
        {/* Navigation and Posting Controls */}
        <div className="mt-4 flex justify-between space-x-4 items-center border-t border-gray-700 pt-4">
            <div className="flex space-x-4">
                <button className="bg-[#3A4363] hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm">
                    Final caption selection
                </button>
                <button className="bg-[#3A4363] hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm">
                    Select Pacing Platform
                </button>
            </div>
          
            <div className="flex space-x-3">
                 <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded transition-colors">
                    Past 2 Selected Platforms
                </button>
                <button onClick={onBack} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded transition-colors">
                    ← Back
                </button>
                <button 
                    onClick={onSkipToCaptions} 
                    className="bg-[#B95B30] hover:bg-[#A3512A] text-white font-bold py-3 px-6 rounded transition-colors"
                >
                    Generate and Customize caption →
                </button>
            </div>
        </div>
      </div>
      
      {/* MODAL INTEGRATION */}
      <AutoGenerateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onImport={handleImportAds} 
      />
    </div>
  );
};

export default CreativeEditor;