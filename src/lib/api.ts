// API utilities for DuckBuck

// API configuration - always use HTTPS for production API
export const API_BASE_URL = 'https://duckbuck-api-814867453885.asia-southeast1.run.app';

export const API_ENDPOINTS = {
  contact: `${API_BASE_URL}/api/v1/contact/submit`,
  newsletter: `${API_BASE_URL}/api/v1/newsletter/subscribe`,
};

export const API_KEY = 'tIo1wN84NxreXE+5vU3ksfX3QluRgwlm+8D0OzFQfFhaShzWFc3qX*^GeBZTvHX==j';

// Interface for API responses
export interface ApiResponse<T = any> {
  success?: boolean;
  status?: string;
  message?: string;
  data?: T;
  error?: string;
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
    const result = await response.json();
    if (!response.ok) {
      return {
        ...result,
        success: false,
        message: result.message || `Error: ${response.status} ${response.statusText}`,
      };
    }
    return result;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Network error. Please try again later.'
    };
  }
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

/**
 * Subscribe to newsletter API call
 */
export async function subscribeNewsletter(data: {
  email: string;
  name?: string;
}): Promise<ApiResponse> {
  return apiCall(API_ENDPOINTS.newsletter, 'POST', data);
}