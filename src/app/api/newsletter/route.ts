// Next.js API route to proxy newsletter subscription requests
// This hides the actual backend URL from the frontend

import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_KEY = process.env.API_KEY;

export async function POST(request: NextRequest) {
  try {
    // Check if environment variables are available
    if (!API_BASE_URL || !API_KEY) {
      console.error('Missing required environment variables: API_BASE_URL or API_KEY');
      return NextResponse.json(
        { success: false, message: 'Service configuration error. Please try again later.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!body.email || !emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Clean the data
    const cleanData = {
      email: body.email.trim().toLowerCase(),
      name: body.name?.trim() || ''
    };

    // Make the actual API call to backend
    const response = await fetch(`${API_BASE_URL}/api/v1/newsletter/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
      },
      body: JSON.stringify(cleanData),
    });

    const result = await response.json();

    if (!response.ok) {
      // Don't expose internal error details to frontend
      let userMessage = 'Subscription failed. Please try again.';
      
      // Handle common error cases with user-friendly messages
      if (response.status === 400) {
        if (result.message?.toLowerCase().includes('already exists') || 
            result.message?.toLowerCase().includes('already subscribed')) {
          userMessage = 'This email is already subscribed to our newsletter.';
        }
      } else if (response.status === 429) {
        userMessage = 'Too many requests. Please try again later.';
      } else if (response.status >= 500) {
        userMessage = 'Server error. Please try again later.';
      }

      return NextResponse.json(
        { success: false, message: userMessage },
        { status: 400 } // Always return 400 to frontend for consistency
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter!'
    });

  } catch (error) {
    // Log error server-side only (not exposed to frontend)
    console.error('Newsletter API Error:', error);
    
    return NextResponse.json(
      { success: false, message: 'Network error. Please try again later.' },
      { status: 500 }
    );
  }
}
