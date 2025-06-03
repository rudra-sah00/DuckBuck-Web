import { useState, useRef, useCallback } from 'react';
import { sendContactForm } from '@/lib/api';
import confetti from 'canvas-confetti';
import { validateEmail } from '@/lib/utils';

export interface FormState {
  name: string;
  email: string;
  message: string;
}

export interface FormErrors {
  name: string;
  email: string;
  message: string;
}

export function useContactForm() {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({
    name: false,
    email: false,
    message: false
  });
  const [formSubmitAttempted, setFormSubmitAttempted] = useState(false);
  const previousFormState = useRef(formState);

  // Validate single field
  const validateField = useCallback((fieldName: keyof FormState) => {
    const value = formState[fieldName];
    let error = '';
    switch(fieldName) {
      case 'name':
        if (!value.trim()) {
          error = 'Name is required';
        } else if (value.trim().length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;
      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!validateEmail(value)) {
          error = 'Please enter a valid email address';
        }
        break;
      case 'message':
        if (!value.trim()) {
          error = 'Message is required';
        } else if (value.trim().length < 10) {
          error = 'Message must be at least 10 characters';
        }
        break;
    }
    setFormErrors(prev => ({ ...prev, [fieldName]: error }));
    return !error;
  }, [formState]);

  // Validate all fields
  const validateForm = useCallback(() => {
    setTouchedFields({ name: true, email: true, message: true });
    const nameValid = validateField('name');
    const emailValid = validateField('email');
    const messageValid = validateField('message');
    return nameValid && emailValid && messageValid;
  }, [validateField]);

  // Handle field blur
  const handleFieldBlur = useCallback(() => {
    const field = focusedField as keyof FormState;
    setFocusedField(null);
    if (field) {
      setTouchedFields(prev => ({ ...prev, [field]: true }));
      validateField(field);
    }
  }, [focusedField, validateField]);

  // Handle field focus
  const handleFieldFocus = useCallback((field: string) => {
    setFocusedField(field);
  }, []);

  // Handle input change
  const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const fieldName = id as keyof FormState;
    setFormState(prev => {
      const newState = { ...prev, [fieldName]: value };
      previousFormState.current = newState;
      return newState;
    });
    if (touchedFields[fieldName] || formSubmitAttempted) {
      validateField(fieldName);
    }
  }, [touchedFields, formSubmitAttempted, validateField]);

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent, onSuccess?: () => void) => {
    e.preventDefault();
    setFormSubmitAttempted(true);
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const response = await sendContactForm(formState);
      if (!response.success) {
        throw new Error(response.message || 'Failed to send message');
      }
      setSubmitStatus('success');
      if (typeof window !== 'undefined') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
      setFormState({ name: '', email: '', message: '' });
      setFormSubmitAttempted(false);
      setTouchedFields({ name: false, email: false, message: false });
      if (onSuccess) onSuccess();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formState,
    setFormState,
    formErrors,
    setFormErrors,
    isSubmitting,
    submitStatus,
    focusedField,
    setFocusedField,
    touchedFields,
    setTouchedFields,
    formSubmitAttempted,
    setFormSubmitAttempted,
    handleFieldFocus,
    handleFieldBlur,
    handleFormChange,
    handleSubmit,
  };
}
