// Centralized error handling utility

export const handleApiError = (error, defaultMessage = 'An error occurred') => {
  console.error('API Error:', error);
  
  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const message = error.response.data?.message || error.response.data?.error || defaultMessage;
    
    return {
      message,
      status,
      isNetworkError: false,
      originalError: error
    };
  } else if (error.request) {
    // Request made but no response received
    return {
      message: 'No response from server. Please check your connection.',
      status: null,
      isNetworkError: true,
      originalError: error
    };
  } else {
    // Error setting up the request
    return {
      message: error.message || defaultMessage,
      status: null,
      isNetworkError: false,
      originalError: error
    };
  }
};

export const showErrorToast = (error, toastFunction) => {
  const errorInfo = handleApiError(error);
  if (toastFunction) {
    toastFunction(errorInfo.message, { type: 'error' });
  } else {
    // Fallback to alert if no toast function provided
    alert(`Error: ${errorInfo.message}`);
  }
};

export const retryRequest = async (requestFn, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
};

