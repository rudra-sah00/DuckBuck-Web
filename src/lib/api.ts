// API utilities for DuckBuck

// API configuration - use environment variables
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://duckbuck-api-814867453885.asia-southeast1.run.app';

export const API_ENDPOINTS = {
  contact: `${API_BASE_URL}/api/v1/contact/submit`,
  newsletter: `${API_BASE_URL}/api/v1/newsletter/subscribe`,
};

export const API_KEY = process.env.API_KEY || 'tIo1wN84NxreXE+5vU3ksfX3QluRgwlm+8D0OzFQfFhaShzWFc3qX*^GeBZTvHX==j';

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
    // Only force HTTPS for production endpoints, not localhost
    let finalEndpoint = endpoint;
    if (
      typeof window !== 'undefined' &&
      window.location.hostname !== 'localhost' &&
      finalEndpoint.startsWith('http:')
    ) {
      finalEndpoint = finalEndpoint.replace('http:', 'https:');
    }
    
    const response = await fetch(finalEndpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
      },
      mode: 'cors',
      body: data ? JSON.stringify(data) : undefined,
      credentials: 'include', 
    });
    
    // Handle non-JSON responses
    let result;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      result = await response.json();
    } else {
      const text = await response.text();
      result = { message: text || `HTTP ${response.status}` };
    }
    
    if (!response.ok) {
      // Only log errors in development
      if (process.env.NODE_ENV === 'development') {
        console.error('API Error:', {
          endpoint: finalEndpoint,
          status: response.status,
          statusText: response.statusText,
          result
        });
      }
      
      return {
        ...result,
        success: false,
        message: result.message || `Request failed with status ${response.status}`,
      };
    }
    
    return result;
  } catch (error: any) {
    // Only log errors in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Network Error:', error);
    }
    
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
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    return {
      success: false,
      message: 'Please enter a valid email address.'
    };
  }
  
  // Clean the data
  const cleanData = {
    email: data.email.trim().toLowerCase(),
    name: data.name?.trim() || ''
  };
  
  return apiCall(API_ENDPOINTS.newsletter, 'POST', cleanData);
}