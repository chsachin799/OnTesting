// API utility functions for making requests
import { apiRequest, API_ENDPOINTS, API_CONFIG } from '../config/api';
import { handleApiError } from './errorHandler';

// Asset API
export const uploadAsset = async (file, assetId, userId = 'default-user', assetType = 'other') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('assetId', assetId);
  formData.append('userId', userId);
  formData.append('assetType', assetType);

  try {
    // Try to proceed with upload directly - health check is optional
    // If the upload fails, we'll get a proper error message
    return await apiRequest(API_ENDPOINTS.UPLOAD_ASSET, {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type header for FormData (browser will set it with boundary)
    });
  } catch (error) {
    // If the error has a response with a message from the backend, use it
    if (error.response && error.response.message) {
      throw new Error(error.response.message);
    }
    
    // If the error has a message property, check for specific error types
    if (error.message) {
      // File size errors
      if (error.message.includes('File too large') || error.message.includes('LIMIT_FILE_SIZE')) {
        throw new Error(error.message || 'File is too large. Maximum file size is 50MB.');
      }
      
      // File type errors
      if (error.message.includes('File type') && error.message.includes('not allowed')) {
        throw new Error(error.message || 'This file type is not supported. Please upload an image, PDF, or video file.');
      }
      
      // Timeout errors
      if (error.name === 'AbortError' || error.name === 'TimeoutError' || error.message.includes('timeout')) {
        throw new Error('Upload timeout. The file may be too large or the server is slow. Please try again.');
      }
      
      // Network/connection errors
      if (error.message.includes('Failed to fetch') || 
          error.message.includes('NetworkError') || 
          error.message.includes('Network error') ||
          error.message.includes('Cannot connect') ||
          error.message.includes('ECONNREFUSED')) {
        throw new Error('Cannot connect to Asset API. Please ensure:\n1. Asset API is running on port 3000\n2. Backend services are started\n3. No firewall is blocking the connection');
      }
      
      // Backend service unavailable errors
      if (error.message.includes('Backend service is not available') || 
          error.message.includes('Asset API is running')) {
        throw new Error('Asset API service is not available. Please ensure the Asset API is running on port 3000.');
      }
    }
    
    // Re-throw with original message if it's already user-friendly
    throw error;
  }
};

// Project API
export const createProject = async (projectData) => {
  return apiRequest(API_ENDPOINTS.CREATE_PROJECT, {
    method: 'POST',
    body: JSON.stringify(projectData),
  });
};

export const getProject = async (projectId) => {
  return apiRequest(API_ENDPOINTS.GET_PROJECT(projectId), {
    method: 'GET',
  });
};

export const updateProject = async (projectId, updateData) => {
  return apiRequest(API_ENDPOINTS.UPDATE_PROJECT(projectId), {
    method: 'PUT',
    body: JSON.stringify(updateData),
  });
};

export const getTemplates = async () => {
  return apiRequest(API_ENDPOINTS.GET_TEMPLATES, {
    method: 'GET',
  });
};

export const getRequiredAssets = async () => {
  return apiRequest(API_ENDPOINTS.GET_REQUIRED_ASSETS, {
    method: 'GET',
  });
};

export const updateGuidelines = async (projectId, ruleId, status) => {
  return apiRequest(API_ENDPOINTS.UPDATE_GUIDELINES(projectId), {
    method: 'PUT',
    body: JSON.stringify({ ruleId, status }),
  });
};

// AI Core API
export const suggestLayout = async (productCategory, brandTone, existingColors = []) => {
  return apiRequest(API_ENDPOINTS.SUGGEST_LAYOUT, {
    method: 'POST',
    body: JSON.stringify({ productCategory, brandTone, existingColors }),
  });
};

export const generateVariations = async (canvasState, targetPlatform) => {
  return apiRequest(API_ENDPOINTS.GENERATE_VARIATIONS, {
    method: 'POST',
    body: JSON.stringify({ canvasState, targetPlatform }),
  });
};

export const generateCaption = async (productSKU, brandTone, targetPlatform) => {
  return apiRequest(API_ENDPOINTS.GENERATE_CAPTION, {
    method: 'POST',
    body: JSON.stringify({ productSKU, brandTone, targetPlatform }),
  });
};

export const autofixCompliance = async (text) => {
  return apiRequest(API_ENDPOINTS.AUTOFIX_COMPLIANCE, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
};

export const generateImage = async (prompt, assetType = 'product-image') => {
  return apiRequest(`${API_CONFIG.AI_CORE}/api/v1/ai/generate-image`, {
    method: 'POST',
    body: JSON.stringify({ prompt, assetType }),
  });
};

export const generateText = async (prompt, tone = 'professional') => {
  return apiRequest(`${API_CONFIG.AI_CORE}/api/v1/ai/generate-text`, {
    method: 'POST',
    body: JSON.stringify({ prompt, tone }),
  });
};

export const generateTemplate = async (description, style = 'modern') => {
  return apiRequest(`${API_CONFIG.AI_CORE}/api/v1/ai/generate-template`, {
    method: 'POST',
    body: JSON.stringify({ description, style }),
  });
};

// Validation API
export const validateCreative = async (canvasState, targetPlatform, assets = []) => {
  return apiRequest(API_ENDPOINTS.VALIDATE_CREATIVE, {
    method: 'POST',
    body: JSON.stringify({ canvasState, targetPlatform, assets }),
  });
};

export const validateCaption = async (text) => {
  return apiRequest(API_ENDPOINTS.VALIDATE_CAPTION, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
};

export const checkFontCompliance = async (fontSize, fontFamily, text) => {
  return apiRequest(API_ENDPOINTS.CHECK_FONT_COMPLIANCE, {
    method: 'POST',
    body: JSON.stringify({ fontSize, fontFamily, text }),
  });
};

// Rendering API
export const renderCreative = async (canvasState, targetPlatform, outputFormats = []) => {
  return apiRequest(API_ENDPOINTS.RENDER_CREATIVE, {
    method: 'POST',
    body: JSON.stringify({ canvasState, targetPlatform, outputFormats }),
  });
};

// Publishing API
export const publishCreative = async (projectId, platform, imageUrl, caption, accessToken) => {
  return apiRequest(API_ENDPOINTS.PUBLISH_CREATIVE, {
    method: 'POST',
    body: JSON.stringify({ projectId, platform, imageUrl, caption, accessToken }),
  });
};

// Analytics API
export const getAnalyticsData = async (postId) => {
  return apiRequest(API_ENDPOINTS.GET_ANALYTICS_DATA(postId), {
    method: 'GET',
  });
};

// Project Management
export const getUserProjects = async (userId, page = 1, limit = 10) => {
  return apiRequest(`${API_CONFIG.PROJECT_API}/api/v1/projects/user/${userId}?page=${page}&limit=${limit}`, {
    method: 'GET',
  });
};

export const searchProjects = async (userId, searchTerm, page = 1, limit = 10) => {
  return apiRequest(`${API_CONFIG.PROJECT_API}/api/v1/projects/search?userId=${userId}&q=${encodeURIComponent(searchTerm)}&page=${page}&limit=${limit}`, {
    method: 'GET',
  });
};

export const deleteProject = async (projectId) => {
  return apiRequest(API_ENDPOINTS.UPDATE_PROJECT(projectId), {
    method: 'DELETE',
  });
};

