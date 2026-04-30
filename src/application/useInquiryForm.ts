/**
 * BC3: Inquiry Funnel — Form State Management Hook
 * Application layer: orchestrates form state, validation, and submission.
 *
 * Depends on:
 *   - domain/inquiry/types (FormData, ValidationResult)
 *   - domain/inquiry/validation (validateInquiryForm)
 *   - infrastructure/form/formSubmitter (FormspreeSubmitter)
 *   - infrastructure/analytics/gtag (conversion tracking)
 *
 * Resource Profile:
 *   RAM    : ~2KB per form instance (state object)
 *   CPU    : Low (validation is O(1))
 *   Network: 1 call on submit (Formspree)
 */

import { useState, useCallback } from 'react';
import type {
  InquiryFormData,
  InquiryProductCategory,
  VolumeRange,
  FormSubmissionResult,
} from '@domain/inquiry/types';
import { validateInquiryForm } from '@domain/inquiry/validation';
import { FormspreeSubmitter } from '@infrastructure/form/formSubmitter';
import { analytics } from '@infrastructure/analytics/gtag';

export interface UseInquiryFormReturn {
  readonly formData: InquiryFormData;
  readonly errors: ReadonlyMap<keyof InquiryFormData, string>;
  readonly isSubmitting: boolean;
  readonly isSubmitted: boolean;
  readonly submitError: string | null;
  updateField: <K extends keyof InquiryFormData>(
    field: K,
    value: InquiryFormData[K]
  ) => void;
  toggleProductInterest: (category: InquiryProductCategory) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  reset: () => void;
}

const INITIAL_FORM_DATA: InquiryFormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  productInterest: [],
  estimatedVolume: 'under-100',
  message: '',
};

const submitter = new FormspreeSubmitter();

export function useInquiryForm(): UseInquiryFormReturn {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ReadonlyMap<keyof InquiryFormData, string>>(
    new Map()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateField = useCallback(
    <K extends keyof InquiryFormData>(field: K, value: InquiryFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev.has(field)) return prev;
        const next = new Map(prev);
        next.delete(field);
        return next;
      });
    },
    []
  );

  const toggleProductInterest = useCallback(
    (category: InquiryProductCategory) => {
      setFormData((prev) => {
        const current = prev.productInterest;
        const updated = current.includes(category)
          ? current.filter((c) => c !== category)
          : [...current, category];
        return { ...prev, productInterest: updated };
      });
      setErrors((prev) => {
        if (!prev.has('productInterest')) return prev;
        const next = new Map(prev);
        next.delete('productInterest');
        return next;
      });
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitError(null);

      const validation = validateInquiryForm(formData);
      if (!validation.isValid) {
        setErrors(validation.errors);
        return;
      }

      setIsSubmitting(true);

      try {
        const result: FormSubmissionResult = await submitter.submit(formData);

        if (result.success) {
          setIsSubmitted(true);
          setFormData(INITIAL_FORM_DATA);
          setErrors(new Map());
          analytics.trackConversion('form_submit');
        } else {
          setSubmitError(result.message);
        }
      } catch {
        setSubmitError(
          'Terjadi kesalahan yang tidak terduga. Silakan coba lagi.'
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  const reset = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors(new Map());
    setIsSubmitting(false);
    setIsSubmitted(false);
    setSubmitError(null);
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    submitError,
    updateField,
    toggleProductInterest,
    handleSubmit,
    reset,
  };
}
