/**
 * BC3: Inquiry Funnel — Pure Validation Functions
 *
 * All functions are pure: deterministic, no side effects, no external imports
 * beyond own domain types.
 *
 * Complexity Analysis (per GAMMA protocol):
 *   validateInquiryForm:
 *     Time  : O(n) where n = number of fields (fixed at 7 → effectively O(1))
 *     Space : O(n) for error map (max 7 entries → effectively O(1))
 */

import type { InquiryFormData, FormValidationResult } from './types';

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^(\+?62|0)\d{8,13}$/;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_COMPANY_LENGTH = 150;

export function validateInquiryForm(data: InquiryFormData): FormValidationResult {
  const errors = new Map<keyof InquiryFormData, string>();

  if (!data.name || data.name.trim().length < MIN_NAME_LENGTH) {
    errors.set('name', `Nama minimal ${MIN_NAME_LENGTH} karakter`);
  } else if (data.name.trim().length > MAX_NAME_LENGTH) {
    errors.set('name', `Nama maksimal ${MAX_NAME_LENGTH} karakter`);
  }

  if (!data.company || data.company.trim().length === 0) {
    errors.set('company', 'Nama perusahaan wajib diisi');
  } else if (data.company.trim().length > MAX_COMPANY_LENGTH) {
    errors.set('company', `Nama perusahaan maksimal ${MAX_COMPANY_LENGTH} karakter`);
  }

  if (!data.email || !EMAIL_PATTERN.test(data.email.trim())) {
    errors.set('email', 'Format email tidak valid');
  }

  if (!data.phone || !PHONE_PATTERN.test(data.phone.replace(/[\s-]/g, ''))) {
    errors.set('phone', 'Format nomor telepon tidak valid (gunakan format Indonesia)');
  }

  if (!data.productInterest || data.productInterest.length === 0) {
    errors.set('productInterest', 'Pilih minimal satu produk yang diminati');
  }

  if (!data.estimatedVolume) {
    errors.set('estimatedVolume', 'Pilih estimasi volume pemesanan');
  }

  if (!data.message || data.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.set('message', `Pesan minimal ${MIN_MESSAGE_LENGTH} karakter`);
  } else if (data.message.trim().length > MAX_MESSAGE_LENGTH) {
    errors.set('message', `Pesan maksimal ${MAX_MESSAGE_LENGTH} karakter`);
  }

  return {
    isValid: errors.size === 0,
    errors,
  };
}
