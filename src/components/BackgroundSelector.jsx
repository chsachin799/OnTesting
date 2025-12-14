// Background Selector Component
import React, { useState, useRef } from 'react';
import { uploadAsset, generateImage } from '../utils/api';

// Helper functions for color conversion
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHex = (rgb) => {
  return `#${[rgb.r, rgb.g, rgb.b].map(x => {
    const hex = Math.max(0, Math.min(255, x)).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('')}`;
};

const ColorInputField = ({ label, value, onChange, max = 255, disabled = false }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-400 mb-1">{label}</label>
    <input
      type="number"
      value={value}
      onChange={(e) => {
        const val = parseInt(e.target.value) || 0;
        onChange(Math.max(0, Math.min(max, val)));
      }}
      min={0}
      max={max}
      disabled={disabled}
      className="w-full bg-gray-900 border border-gray-700 rounded p-1 text-white text-sm focus:outline-none focus:border-indigo-500 disabled:opacity-50"
    />
  </div>
);

const BackgroundSelector = ({ onSelect, onClose }) => {
  const [mode, setMode] = useState('color'); // 'color', 'upload', 'generate'
  const [selectedColor, setSelectedColor] = useState('#FFFFFF');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const colors = [
    '#FFFFFF', '#000000', '#F0F0F0', '#E0E0E0',
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
    '#F8B739', '#E74C3C', '#3498DB', '#2ECC71',
  ];

  const gradients = [
    { name: 'Sunset', colors: ['#FF6B6B', '#FFA07A'] },
    { name: 'Ocean', colors: ['#4ECDC4', '#45B7D1'] },
    { name: 'Purple', colors: ['#BB8FCE', '#85C1E2'] },
    { name: 'Green', colors: ['#98D8C8', '#2ECC71'] },
    { name: 'Warm', colors: ['#F8B739', '#FF6B6B'] },
    { name: 'Cool', colors: ['#45B7D1', '#4ECDC4'] },
  ];

  const handleColorSelect = (color) => {
    onSelect({ type: 'color', value: color });
    onClose();
  };

  const handleGradientSelect = (gradient) => {
    onSelect({ type: 'gradient', value: gradient });
    onClose();
  };

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const response = await uploadAsset(file, `bg-${Date.now()}`, 'default-user', 'background');
      if (response.success) {
        onSelect({ type: 'image', value: response.data.finalUrl });
        onClose();
      } else {
        alert('Upload failed. Please try again.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      // Error message is already formatted by uploadAsset function
      const errorMessage = error.message || 'Upload failed. Please try again.';
      alert(`Upload failed: ${errorMessage}\n\nPlease ensure the Asset API is running on port 3000.`);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = null;
      }
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await generateImage('professional background for retail media banner, clean, modern', 'background');
      if (response.success && response.imageUrl) {
        // Create blob and upload
        const imageResponse = await fetch(response.imageUrl);
        const blob = await imageResponse.blob();
        const file = new File([blob], `bg-generated-${Date.now()}.png`, { type: 'image/png' });
        
        const uploadResponse = await uploadAsset(file, `bg-${Date.now()}`, 'default-user', 'background');
        if (uploadResponse.success) {
          onSelect({ type: 'image', value: uploadResponse.data.finalUrl });
          onClose();
        } else {
          onSelect({ type: 'image', value: response.imageUrl });
          onClose();
        }
      } else {
        alert('Generation failed. Please try again.');
      }
    } catch (error) {
      console.error('Generate error:', error);
      const errorMessage = error.message || 'Generation failed. Please try again.';
      alert(`Generation failed: ${errorMessage}\n\nPlease ensure backend services are running.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-2xl font-bold mb-6 text-white">Select Background</h3>

        {/* Mode Selection */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setMode('color')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === 'color' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300'
            }`}
          >
            Colors
          </button>
          <button
            onClick={() => setMode('upload')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === 'upload' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300'
            }`}
          >
            Upload Image
          </button>
          <button
            onClick={() => setMode('generate')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === 'generate' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300'
            }`}
          >
            Generate with AI
          </button>
        </div>

        {/* Color Mode */}
        {mode === 'color' && (
          <div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-gray-300">Solid Colors</label>
              <div className="grid grid-cols-6 gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorSelect(color)}
                    className="w-16 h-16 rounded-lg border-2 border-gray-600 hover:border-white transition-all"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-gray-300">Gradients</label>
              <div className="grid grid-cols-3 gap-4">
                {gradients.map((gradient, index) => (
                  <button
                    key={index}
                    onClick={() => handleGradientSelect(gradient)}
                    className="h-24 rounded-lg border-2 border-gray-600 hover:border-white transition-all relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${gradient.colors[0]}, ${gradient.colors[1]})`,
                    }}
                  >
                    <span className="text-white font-semibold drop-shadow-lg">{gradient.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-gray-300">Custom Color</label>
              
              {/* Color Picker */}
              <div className="mb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <label className="text-sm text-gray-400 w-24">Color Picker:</label>
                  <input
                    type="color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-20 h-20 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Hex Input */}
              <div className="mb-4">
                <div className="flex items-center space-x-3">
                  <label className="text-sm text-gray-400 w-24">Hex Code:</label>
                  <input
                    type="text"
                    value={selectedColor}
                    onChange={(e) => {
                      const hex = e.target.value;
                      if (/^#[0-9A-Fa-f]{0,6}$/.test(hex) || hex === '') {
                        if (hex.length === 7 || hex === '') {
                          setSelectedColor(hex || '#FFFFFF');
                        } else {
                          setSelectedColor(hex);
                        }
                      }
                    }}
                    placeholder="#FFFFFF"
                    className="flex-1 bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                    maxLength={7}
                  />
                </div>
              </div>

              {/* RGBA Input */}
              <div className="mb-4">
                <label className="text-sm text-gray-400 mb-2 block">RGBA Values:</label>
                <div className="grid grid-cols-5 gap-2">
                  <ColorInputField
                    label="R"
                    value={hexToRgb(selectedColor)?.r || 255}
                    onChange={(val) => setSelectedColor(rgbToHex({ r: val, g: hexToRgb(selectedColor)?.g || 255, b: hexToRgb(selectedColor)?.b || 255 }))}
                    max={255}
                  />
                  <ColorInputField
                    label="G"
                    value={hexToRgb(selectedColor)?.g || 255}
                    onChange={(val) => setSelectedColor(rgbToHex({ r: hexToRgb(selectedColor)?.r || 255, g: val, b: hexToRgb(selectedColor)?.b || 255 }))}
                    max={255}
                  />
                  <ColorInputField
                    label="B"
                    value={hexToRgb(selectedColor)?.b || 255}
                    onChange={(val) => setSelectedColor(rgbToHex({ r: hexToRgb(selectedColor)?.r || 255, g: hexToRgb(selectedColor)?.g || 255, b: val }))}
                    max={255}
                  />
                  <ColorInputField
                    label="A"
                    value={100}
                    onChange={() => {}}
                    max={100}
                    disabled
                  />
                </div>
              </div>

              <button
                onClick={() => handleColorSelect(selectedColor)}
                className="w-full px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
              >
                Use This Color
              </button>
            </div>
          </div>
        )}

        {/* Upload Mode */}
        {mode === 'upload' && (
          <div className="text-center">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleUpload}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-600 rounded-lg p-12 cursor-pointer hover:border-indigo-500 transition-colors"
            >
              {isUploading ? (
                <p className="text-white text-xl">Uploading...</p>
              ) : (
                <>
                  <p className="text-6xl mb-4">📤</p>
                  <p className="text-white text-xl mb-2">Click to Upload Background Image</p>
                  <p className="text-gray-400 text-sm">PNG, JPG, or GIF up to 10MB</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Generate Mode */}
        {mode === 'generate' && (
          <div className="text-center">
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-12">
              <p className="text-6xl mb-4">✨</p>
              <p className="text-white text-xl mb-4">Generate Background with AI</p>
              <p className="text-gray-400 text-sm mb-6">
                AI will create a professional background for your banner
              </p>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`px-8 py-3 rounded-lg transition-colors ${
                  isGenerating
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                {isGenerating ? 'Generating...' : '✨ Generate Background'}
              </button>
            </div>
          </div>
        )}

        {/* Close Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BackgroundSelector;

