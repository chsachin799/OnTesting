// Text Editor Component for CTAs and Text
import React, { useState } from 'react';
import { generateText } from '../utils/api';

const TextEditor = ({ onSave, onClose }) => {
  const [text, setText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await generateText('Create a compelling call-to-action text for a retail media banner. Make it engaging and action-oriented.', 'professional');
      if (response.success && response.text) {
        setText(response.text);
      } else {
        alert('Generation failed. Please try again.');
      }
    } catch (error) {
      console.error('Generate error:', error);
      alert(`Generation failed: ${error.message || 'Please check if AI service is running'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (text.trim()) {
      onSave(text);
      onClose();
    } else {
      alert('Please enter some text or generate it.');
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            CTAs and Text Editor
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Single Text Area - Only One */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-3 text-gray-300">
            Banner Text / Call-to-Action
          </label>
          <textarea
            value={text}
            onChange={(e) => {
              e.stopPropagation();
              setText(e.target.value);
            }}
            onKeyDown={(e) => e.stopPropagation()}
            onKeyUp={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            placeholder="Enter your call-to-action text here... (e.g., 'Shop Now!', 'Get 50% Off Today', 'Limited Time Offer')"
            className="w-full h-40 p-4 bg-gray-900 border-2 border-gray-700 rounded-xl text-white resize-none focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600"
            rows={5}
            autoFocus={false}
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-400">
              {text.length} characters
            </p>
            <p className="text-xs text-gray-500">
              Recommended: 10-50 characters for best results
            </p>
          </div>
        </div>

        {/* Generate Button */}
        <div className="mb-6" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleGenerate();
            }}
            disabled={isGenerating}
            className={`w-full px-6 py-3 rounded-xl transition-all font-semibold ${
              isGenerating
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating with AI...
              </span>
            ) : (
              '✨ Generate with AI'
            )}
          </button>
        </div>

        {/* Preview */}
        {text && (
          <div className="mb-6 p-5 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border-2 border-indigo-500/30 shadow-lg">
            <p className="text-sm font-semibold text-indigo-400 mb-3 flex items-center">
              <span className="mr-2">👁️</span>
              Preview
            </p>
            <p className="text-white text-lg font-medium leading-relaxed">{text}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!text.trim()}
            className={`px-6 py-2.5 rounded-xl transition-all font-medium ${
              text.trim()
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-500 text-gray-400 cursor-not-allowed'
            }`}
          >
            Save Text
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextEditor;

