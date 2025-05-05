// API utilities for DuckBuck

// API configuration - always use HTTPS for production API
export const API_BASE_URL = 'https://api.duckbuck.app/api';

export const API_ENDPOINTS = {
  waitlist: `${API_BASE_URL}/waitlist`,
  contact: `${API_BASE_URL}/contact/submit`
};

export const API_KEY = 'b5735G58099503d10ab75a2d795bd19e03e07fa6059641ffac6546fe798b89Oc';

// Interface for API responses
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

/**
 * Generic API call function with proper error handling
 */
export async function apiCall<T = any>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
  data?: any
): Promise<ApiResponse<T>> {
  try {
    console.log(`Making ${method} request to: ${endpoint}`);
    
    // Make sure endpoint is always using HTTPS
    let secureEndpoint = endpoint;
    if (secureEndpoint.startsWith('http:')) {
      secureEndpoint = secureEndpoint.replace('http:', 'https:');
    }
    
    const response = await fetch(secureEndpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      },
      mode: 'cors',
      body: data ? JSON.stringify(data) : undefined,
    });

    // If the server responded but with an error status
    if (!response.ok) {
      console.error(`Server responded with status: ${response.status}`);
      // Try to parse the error message if possible
      try {
        const errorData = await response.json();
        return {
          success: false,
          message: errorData.message || `Error: ${response.status} ${response.statusText}`
        };
      } catch (parseError) {
        // If we can't parse the error JSON, return a generic error
        return {
          success: false,
          message: `Server error: ${response.status} ${response.statusText}`
        };
      }
    }

    // Parse successful response
    const result = await response.json();
    return result;
  } catch (error: any) {
    console.error('API call error:', error);
    
    // Network errors (like CORS or connection issues)
    return {
      success: false,
      message: error.message || 'Network error. Please try again later.'
    };
  }
}

/**
 * Join waitlist API call
 */
export async function joinWaitlist(email: string): Promise<ApiResponse> {
  return apiCall(API_ENDPOINTS.waitlist, 'POST', { email });
}

/**
 * Send contact form API call
 */
export async function sendContactForm(data: {
  name: string;
  email: string;
  message: string;
}): Promise<ApiResponse> {
  return apiCall(API_ENDPOINTS.contact, 'POST', data);
}