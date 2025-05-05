"use client";

import dynamic from "next/dynamic";
import React, { useState, useEffect } from "react";
import { joinWaitlist } from '@/lib/api';

// Dynamically import the WaitlistPopup to avoid SSR issues with localStorage
const WaitlistPopup = dynamic(() => import("@/components/ui/WaitlistPopup"), {
  ssr: false
});

interface ClientWaitlistPopupProps {
  delayMs?: number;
}

export default function ClientWaitlistPopup({ delayMs = 5000 }: ClientWaitlistPopupProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  useEffect(() => {
    // Check if user already subscribed on component mount
    const hasSubscribed = localStorage?.getItem('waitlistSubscribed') === 'true';
    const savedEmail = localStorage?.getItem('waitlistUserEmail');
    
    if (hasSubscribed && savedEmail) {
      setSubmitted(true);
      setEmail(savedEmail);
    }
  }, []);
  
  // Validate email
  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Use the new API utility
      const result = await joinWaitlist(email);
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to join waitlist');
      }

      // Success
      setSubmitted(true);
      localStorage.setItem('waitlistSubscribed', 'true');
      localStorage.setItem('waitlistUserEmail', email);
      
    } catch (error: any) {
      console.error('Waitlist submission error:', error);
      setError(error.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return <WaitlistPopup delayMs={delayMs} />;
}