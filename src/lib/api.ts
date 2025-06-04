// API utilities for DuckBuck

// API configuration - use Next.js API routes to proxy requests
// This hides the actual backend URL from the frontend for security
export const API_ENDPOINTS = {
  contact: '/api/contact',
  newsletter: '/api/newsletter',
};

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
 * Now calls Next.js API routes instead of external backend directly
 */
export async function apiCall<T = any>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
  data?: any
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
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
      // In production, suppress detailed error logging for security
      if (process.env.NODE_ENV === 'development') {
        console.error('API Error:', {
          endpoint,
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
    // In production, suppress detailed error logging for security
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
 * Now uses Next.js API route for better security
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
 * Now uses Next.js API route for better security
 */
export async function subscribeNewsletter(data: {
  email: string;
  name?: string;
}): Promise<ApiResponse> {
  return apiCall(API_ENDPOINTS.newsletter, 'POST', data);
}