// Font Selector Component
import React, { useState } from 'react';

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

const FontSelector = ({ onSelect, onClose }) => {
  const [selectedFont, setSelectedFont] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState('regular');
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [selectedSize, setSelectedSize] = useState(24);

  const fonts = [
    { name: 'Arial', family: 'Arial, sans-serif' },
    { name: 'Helvetica', family: 'Helvetica, Arial, sans-serif' },
    { name: 'Times New Roman', family: '"Times New Roman", serif' },
    { name: 'Georgia', family: 'Georgia, serif' },
    { name: 'Verdana', family: 'Verdana, sans-serif' },
    { name: 'Courier New', family: '"Courier New", monospace' },
    { name: 'Roboto', family: '"Roboto", sans-serif' },
    { name: 'Open Sans', family: '"Open Sans", sans-serif' },
    { name: 'Montserrat', family: '"Montserrat", sans-serif' },
    { name: 'Playfair Display', family: '"Playfair Display", serif' },
    { name: 'Lato', family: '"Lato", sans-serif' },
    { name: 'Poppins', family: '"Poppins", sans-serif' },
  ];

  const styles = [
    { value: 'regular', label: 'Regular' },
    { value: 'bold', label: 'Bold' },
    { value: 'italic', label: 'Italic' },
    { value: 'bold-italic', label: 'Bold Italic' },
  ];

  const colors = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080',
    '#FFC0CB', '#A52A2A', '#808080', '#008000', '#000080',
  ];

  const sizes = [12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72];

  const handleConfirm = () => {
    if (selectedFont) {
      onSelect({
        font: selectedFont,
        style: selectedStyle,
        color: selectedColor,
        size: selectedSize,
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-2xl font-bold mb-6 text-white">Select Font & Style</h3>

        {/* Font Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2 text-gray-300">Font Family</label>
          <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
            {fonts.map((font) => (
              <button
                key={font.name}
                onClick={() => setSelectedFont(font)}
                className={`p-3 rounded-lg border-2 text-left transition-colors ${
                  selectedFont?.name === font.name
                    ? 'border-indigo-500 bg-indigo-900/30'
                    : 'border-gray-600 bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <p className="text-white font-semibold">{font.name}</p>
                <p className="text-xs text-gray-400" style={{ fontFamily: font.family }}>
                  Sample Text
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Style Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2 text-gray-300">Style</label>
          <div className="flex space-x-2">
            {styles.map((style) => (
              <button
                key={style.value}
                onClick={() => setSelectedStyle(style.value)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedStyle === style.value
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        {/* Color Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2 text-gray-300">Color</label>
          
          {/* Color Presets */}
          <div className="mb-4">
            <div className="flex space-x-2 flex-wrap mb-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-lg border-2 transition-transform ${
                    selectedColor === color ? 'border-white scale-110' : 'border-gray-600'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Color Input Methods */}
          <div className="space-y-3">
            {/* Color Picker */}
            <div className="flex items-center space-x-3">
              <label className="text-sm text-gray-400 w-24">Color Picker:</label>
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-16 h-10 rounded cursor-pointer"
              />
            </div>

            {/* Hex Input */}
            <div className="flex items-center space-x-3">
              <label className="text-sm text-gray-400 w-24">Hex Code:</label>
              <input
                type="text"
                value={selectedColor}
                onChange={(e) => {
                  const hex = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(hex) || hex === '') {
                    if (hex.length === 7 || hex === '') {
                      setSelectedColor(hex || '#000000');
                    } else {
                      setSelectedColor(hex);
                    }
                  }
                }}
                placeholder="#000000"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                maxLength={7}
              />
            </div>

            {/* RGBA Input */}
            <div className="grid grid-cols-5 gap-2">
              <label className="text-sm text-gray-400 col-span-5">RGBA:</label>
              <ColorInputField
                label="R"
                value={hexToRgb(selectedColor)?.r || 0}
                onChange={(val) => setSelectedColor(rgbToHex({ r: val, g: hexToRgb(selectedColor)?.g || 0, b: hexToRgb(selectedColor)?.b || 0 }))}
                max={255}
              />
              <ColorInputField
                label="G"
                value={hexToRgb(selectedColor)?.g || 0}
                onChange={(val) => setSelectedColor(rgbToHex({ r: hexToRgb(selectedColor)?.r || 0, g: val, b: hexToRgb(selectedColor)?.b || 0 }))}
                max={255}
              />
              <ColorInputField
                label="B"
                value={hexToRgb(selectedColor)?.b || 0}
                onChange={(val) => setSelectedColor(rgbToHex({ r: hexToRgb(selectedColor)?.r || 0, g: hexToRgb(selectedColor)?.g || 0, b: val }))}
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
        </div>

        {/* Size Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            Size: {selectedSize}px
          </label>
          <input
            type="range"
            min="12"
            max="72"
            value={selectedSize}
            onChange={(e) => setSelectedSize(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>12px</span>
            <span>72px</span>
          </div>
        </div>

        {/* Preview */}
        {selectedFont && (
          <div className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Preview:</p>
            <p
              style={{
                fontFamily: selectedFont.family,
                fontWeight: selectedStyle.includes('bold') ? 'bold' : 'normal',
                fontStyle: selectedStyle.includes('italic') ? 'italic' : 'normal',
                color: selectedColor,
                fontSize: `${selectedSize}px`,
              }}
            >
              Sample Text Preview
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedFont}
            className={`px-6 py-2 rounded-lg transition-colors ${
              selectedFont
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                : 'bg-gray-500 text-gray-400 cursor-not-allowed'
            }`}
          >
            Confirm Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default FontSelector;

