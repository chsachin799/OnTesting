// Template Library Component
import React, { useState, useEffect } from 'react';
import { getTemplates, generateTemplate } from '../utils/api';

const TemplateLibrary = ({ onSelect, onClose }) => {
  const [templates, setTemplates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await getTemplates();
      // Always use default templates, merge with API templates if available
      const defaultTemplates = getDefaultTemplates();
      if (response.success && response.templates && response.templates.length > 0) {
        // Merge API templates with defaults, prioritizing defaults
        setTemplates([...defaultTemplates, ...response.templates]);
      } else {
        // Always show default templates
        setTemplates(defaultTemplates);
      }
    } catch (error) {
      console.error('Error fetching templates:', error);
      // Always show default templates on error
      setTemplates(getDefaultTemplates());
    } finally {
      setIsLoading(false);
    }
  };

  const getDefaultTemplates = () => [
    { 
      _id: '1', 
      title: 'Modern Minimalist', 
      targetPlatform: 'INSTAGRAM', 
      description: 'Clean lines, ample whitespace, perfect for premium brands',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '🎨',
      style: 'minimalist'
    },
    { 
      _id: '2', 
      title: 'Bold & Vibrant', 
      targetPlatform: 'FACEBOOK', 
      description: 'Eye-catching colors, high energy, great for promotions',
      gradient: 'from-red-500 to-pink-500',
      icon: '🔥',
      style: 'bold'
    },
    { 
      _id: '3', 
      title: 'Elegant Classic', 
      targetPlatform: 'INSTAGRAM', 
      description: 'Sophisticated design with timeless appeal',
      gradient: 'from-purple-500 to-indigo-500',
      icon: '✨',
      style: 'elegant'
    },
    { 
      _id: '4', 
      title: 'Tech Style', 
      targetPlatform: 'TIKTOK', 
      description: 'Futuristic and modern, perfect for tech products',
      gradient: 'from-green-500 to-emerald-500',
      icon: '💻',
      style: 'tech'
    },
    { 
      _id: '5', 
      title: 'Luxury Brand', 
      targetPlatform: 'INSTAGRAM', 
      description: 'Premium feel with gold accents and refined typography',
      gradient: 'from-yellow-500 to-amber-500',
      icon: '💎',
      style: 'luxury'
    },
    { 
      _id: '6', 
      title: 'Casual Fun', 
      targetPlatform: 'FACEBOOK', 
      description: 'Playful and approachable, great for lifestyle brands',
      gradient: 'from-orange-500 to-red-500',
      icon: '🎉',
      style: 'casual'
    },
    { 
      _id: '7', 
      title: 'Nature Inspired', 
      targetPlatform: 'INSTAGRAM', 
      description: 'Organic shapes and earthy tones for natural products',
      gradient: 'from-green-400 to-teal-500',
      icon: '🌿',
      style: 'nature'
    },
    { 
      _id: '8', 
      title: 'Dark Mode', 
      targetPlatform: 'TIKTOK', 
      description: 'Sleek dark theme with neon accents',
      gradient: 'from-gray-800 to-gray-900',
      icon: '🌙',
      style: 'dark'
    },
    { 
      _id: '9', 
      title: 'Retro Wave', 
      targetPlatform: 'FACEBOOK', 
      description: '80s inspired with neon gradients and bold patterns',
      gradient: 'from-pink-500 via-purple-500 to-blue-500',
      icon: '🌈',
      style: 'retro'
    },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await generateTemplate('retail media banner', 'modern');
      if (response.success && response.template) {
        // Add generated template to list
        const newTemplate = {
          ...response.template,
          gradient: 'from-indigo-500 to-purple-500',
          icon: '✨',
          description: 'AI Generated Template'
        };
        setTemplates(prev => [newTemplate, ...prev]);
        setSelectedTemplate(newTemplate);
        // Auto-select the generated template and close modal
        setTimeout(() => {
          onSelect(newTemplate);
          onClose(); // Close the modal after auto-selection
        }, 500);
      } else {
        alert('Generation failed. Please try again.');
      }
    } catch (error) {
      console.error('Generate error:', error);
      alert(`Generation failed: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTemplateClick = (template) => {
    setSelectedTemplate(template);
    // Don't auto-select, let user confirm with button
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700">
          <div className="flex items-center space-x-4">
            <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-white text-xl font-semibold">Loading templates...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm overflow-y-auto py-8">
      <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-2xl p-8 max-w-6xl w-full mx-4 shadow-2xl border border-gray-700 my-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Template Library
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors text-3xl leading-none font-light ml-4"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="text-gray-400 text-sm">Choose a template or generate a custom one with AI</p>
          </div>
          <div className="flex space-x-3 ml-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`px-6 py-3 rounded-xl transition-all font-semibold shadow-lg ${
                isGenerating
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-700 hover:via-indigo-700 hover:to-purple-700 text-white hover:shadow-xl transform hover:scale-105'
              }`}
            >
              {isGenerating ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                '✨ Generate Template'
              )}
            </button>
          </div>
        </div>

        {/* Templates Grid */}
        {templates.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg mb-4">No templates available</p>
            <button
              onClick={() => setTemplates(getDefaultTemplates())}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
            >
              Load Sample Templates
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {templates.map((template) => (
            <div
              key={template._id || template.id}
              onClick={() => handleTemplateClick(template)}
              className={`group relative bg-gradient-to-br ${template.gradient || 'from-gray-700 to-gray-800'} rounded-2xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border-2 ${
                selectedTemplate?._id === template._id 
                  ? 'border-indigo-400 shadow-2xl shadow-indigo-500/50 ring-4 ring-indigo-500/30' 
                  : 'border-transparent hover:border-indigo-400/50'
              } overflow-hidden`}
            >
              {/* Animated Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center transform group-hover:scale-110 transition-transform duration-300">
                  {template.icon || '📄'}
                </div>
                <h4 className="text-white font-bold text-xl text-center mb-2 group-hover:text-indigo-200 transition-colors">
                  {template.title || 'Template'}
                </h4>
                <p className="text-white/80 text-sm text-center mb-3 font-medium">
                  {template.targetPlatform || 'Universal'}
                </p>
                <p className="text-white/60 text-xs text-center leading-relaxed">
                  {template.description || 'Professional template design'}
                </p>
              </div>

              {/* Selection Indicator */}
              {selectedTemplate?._id === template._id && (
                <div className="absolute top-4 right-4 bg-indigo-500 rounded-full p-2 animate-pulse">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-300 rounded-2xl"></div>
            </div>
          ))}
          </div>
        )}

        {/* Info Footer */}
        <div className="mt-6 p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/30 mb-6">
          <p className="text-center text-gray-300 text-sm">
            <span className="font-semibold text-indigo-400">💡 Tip:</span> Click on any template to select it, or use AI to generate a custom template tailored to your needs.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-700">
          <div className="text-sm text-gray-400">
            {selectedTemplate ? (
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Selected: <span className="text-indigo-400 font-semibold ml-1">{selectedTemplate.title}</span>
              </span>
            ) : (
              'No template selected'
            )}
          </div>
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (selectedTemplate) {
                  onSelect(selectedTemplate);
                  onClose(); // Close the modal after selection
                } else {
                  alert('Please select a template first or generate one using AI.');
                }
              }}
              disabled={!selectedTemplate}
              className={`px-6 py-3 rounded-xl transition-all font-semibold shadow-lg ${
                selectedTemplate
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              {selectedTemplate ? '✓ Confirm Selection' : 'Select a Template'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateLibrary;

