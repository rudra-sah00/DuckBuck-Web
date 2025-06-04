// API utilities for DuckBuck

// API configuration - uses backend API directly
export const API_ENDPOINTS = {
  contact: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/contact/submit`,
  newsletter: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/newsletter/subscribe`,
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
 * Generic API call function with complete error suppression in production
 * Calls the backend API directly with authentication
 */
export async function apiCall<T = any>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
  data?: any
): Promise<ApiResponse<T>> {
  try {
    // Create a custom fetch with error suppression
    const response = await new Promise<Response>((resolve, reject) => {
      // Override console methods to suppress all output in production
      const originalConsoleError = console.error;
      const originalConsoleWarn = console.warn;
      const originalConsoleLog = console.log;
      
      // Suppress console in production
      if (process.env.NODE_ENV === 'production') {
        console.error = () => {};
        console.warn = () => {};
        console.log = () => {};
      }
      
      fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': process.env.NEXT_PUBLIC_API_KEY || '',
        },
        body: data ? JSON.stringify(data) : undefined,
      })
      .then(resolve)
      .catch((error) => {
        // Suppress fetch errors completely in production
        if (process.env.NODE_ENV === 'development') {
          reject(error);
        } else {
          // Return a generic error response
          reject(new Error('Network error'));
        }
      })
      .finally(() => {
        // Restore console functions
        if (process.env.NODE_ENV === 'production') {
          console.error = originalConsoleError;
          console.warn = originalConsoleWarn;
          console.log = originalConsoleLog;
        }
      });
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
      // Return user-friendly error messages without exposing internal details
      let userMessage = 'Something went wrong. Please try again.';
      
      if (response.status === 400) {
        if (result.message?.toLowerCase().includes('already exists') || 
            result.message?.toLowerCase().includes('already subscribed')) {
          userMessage = 'This email is already subscribed to our newsletter.';
        } else if (result.message?.toLowerCase().includes('invalid email')) {
          userMessage = 'Please enter a valid email address.';
        } else if (result.message?.toLowerCase().includes('required')) {
          userMessage = 'Please fill in all required fields.';
        }
      } else if (response.status === 429) {
        userMessage = 'Too many requests. Please try again later.';
      } else if (response.status >= 500) {
        userMessage = 'Server error. Please try again later.';
      }
      
      return {
        success: false,
        message: userMessage,
      };
    }
    
    return {
      success: true,
      message: result.message || 'Success!',
      data: result.data
    };
  } catch (error: any) {
    // Completely suppress network errors in production
    return {
      success: false,
      message: 'Unable to connect. Please check your internet connection and try again.'
    };
  }
}

/**
 * Send contact form API call
 * Calls backend API directly with error suppression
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
 * Calls backend API directly with error suppression
 */
export async function subscribeNewsletter(data: {
  email: string;
  name?: string;
}): Promise<ApiResponse> {
  return apiCall(API_ENDPOINTS.newsletter, 'POST', data);
}