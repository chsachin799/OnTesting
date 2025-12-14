// API Configuration for Frontend
// Centralized API endpoint configuration

const API_CONFIG = {
  // Backend Service URLs
  ASSET_API: import.meta.env.VITE_ASSET_API_URL || 'http://localhost:3000',
  PROJECT_API: import.meta.env.VITE_PROJECT_API_URL || 'http://localhost:3001',
  VALIDATION_API: import.meta.env.VITE_VALIDATION_API_URL || 'http://localhost:3002',
  AI_CORE: import.meta.env.VITE_AI_CORE_URL || 'http://localhost:3003',
  RENDERING_API: import.meta.env.VITE_RENDERING_API_URL || 'http://localhost:3004',
  PUBLISHING_API: import.meta.env.VITE_PUBLISHING_API_URL || 'http://localhost:3005',
  ANALYTICS_API: import.meta.env.VITE_ANALYTICS_API_URL || 'http://localhost:3006',
};

// API Endpoints
export const API_ENDPOINTS = {
  // Asset API
  UPLOAD_ASSET: `${API_CONFIG.ASSET_API}/api/v1/assets/upload`,
  
  // Project API
  CREATE_PROJECT: `${API_CONFIG.PROJECT_API}/api/v1/projects`,
  GET_PROJECT: (id) => `${API_CONFIG.PROJECT_API}/api/v1/projects/${id}`,
  UPDATE_PROJECT: (id) => `${API_CONFIG.PROJECT_API}/api/v1/projects/${id}`,
  GET_TEMPLATES: `${API_CONFIG.PROJECT_API}/api/v1/projects/templates`,
  GET_REQUIRED_ASSETS: `${API_CONFIG.PROJECT_API}/api/v1/projects/required-assets`,
  UPDATE_GUIDELINES: (projectId) => `${API_CONFIG.PROJECT_API}/api/v1/projects/${projectId}/guidelines`,
  GET_ANALYTICS: (projectId) => `${API_CONFIG.PROJECT_API}/api/v1/projects/${projectId}/analytics`,
  
  // AI Core
  SUGGEST_LAYOUT: `${API_CONFIG.AI_CORE}/api/v1/ai/suggest-layout`,
  GENERATE_VARIATIONS: `${API_CONFIG.AI_CORE}/api/v1/ai/generate-variations`,
  GENERATE_CAPTION: `${API_CONFIG.AI_CORE}/api/v1/ai/generate-caption`,
  AUTOFIX_COMPLIANCE: `${API_CONFIG.AI_CORE}/api/v1/ai/compliance/autofix`,
  
  // Validation API
  VALIDATE_CREATIVE: `${API_CONFIG.VALIDATION_API}/api/v1/validate/creative`,
  VALIDATE_CAPTION: `${API_CONFIG.VALIDATION_API}/api/v1/validate/caption`,
  CHECK_FONT_COMPLIANCE: `${API_CONFIG.VALIDATION_API}/api/v1/validate/font`,
  
  // Rendering API
  RENDER_CREATIVE: `${API_CONFIG.RENDERING_API}/api/v1/render`,
  
  // Publishing API
  PUBLISH_CREATIVE: `${API_CONFIG.PUBLISHING_API}/api/v1/publish`,
  
  // Analytics API
  GET_ANALYTICS_DATA: (postId) => `${API_CONFIG.ANALYTICS_API}/api/v1/analytics/${postId}`,
  
  // AI Text & Template Generation
  GENERATE_TEXT: `${API_CONFIG.AI_CORE}/api/v1/ai/generate-text`,
  GENERATE_TEMPLATE: `${API_CONFIG.AI_CORE}/api/v1/ai/generate-template`,
};

// API Utility Functions
export const apiRequest = async (url, options = {}) => {
  // Don't set default Content-Type if body is FormData (browser will set it with boundary)
  const isFormData = options.body instanceof FormData;
  const defaultOptions = {
    headers: isFormData ? {} : {
      'Content-Type': 'application/json',
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = { message: `HTTP error! status: ${response.status}` };
      }
      
      const error = new Error(errorData.message || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      error.response = errorData;
      throw error;
    }
    
    return await response.json();
  } catch (error) {
    // If error is already a custom Error with a message, preserve it
    if (error instanceof Error && error.message) {
      // Check for network/connection errors
      if (error.name === 'TypeError' && 
          (error.message.includes('fetch') || 
           error.message.includes('Failed to fetch') ||
           error.message.includes('NetworkError'))) {
        // Determine which service based on URL
        let serviceName = 'backend service';
        if (url.includes('3000')) serviceName = 'Asset API (port 3000)';
        else if (url.includes('3001')) serviceName = 'Project API (port 3001)';
        else if (url.includes('3002')) serviceName = 'Validation API (port 3002)';
        else if (url.includes('3003')) serviceName = 'AI Core (port 3003)';
        else if (url.includes('3004')) serviceName = 'Rendering API (port 3004)';
        else if (url.includes('3005')) serviceName = 'Publishing API (port 3005)';
        else if (url.includes('3006')) serviceName = 'Analytics API (port 3006)';
        
        throw new Error(`Cannot connect to ${serviceName}. Please ensure backend services are running.`);
      }
      
      // Re-throw if it's already a formatted error
      throw error;
    }
    
    // Handle timeout errors
    if (error.name === 'AbortError' || error.name === 'TimeoutError') {
      throw new Error('Request timeout. Please try again.');
    }
    
    // Fallback for unexpected errors
    throw new Error(error.message || 'An unexpected error occurred');
  }
};

export { API_CONFIG };
export default API_CONFIG;

