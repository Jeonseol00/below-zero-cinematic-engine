/**
 * BC3: Inquiry Funnel — Domain Types
 * B2B inquiry form data, validation results, and submission outcomes.
 *
 * PURE DOMAIN — zero external imports.
 * Implements ALPHA interface contract exactly.
 *
 * Note: ProductCategory is re-declared here to avoid cross-BC import.
 * This follows Anti-Corruption Layer principle from ALPHA's dependency rules.
 */

export type InquiryProductCategory =
  | 'croissant'
  | 'donat'
  | 'salt-bread'
  | 'puff-pastry'
  | 'sandwich'
  | 'cake';

export interface InquiryFormData {
  readonly name: string;
  readonly company: string;
  readonly email: string;
  readonly phone: string;
  readonly productInterest: InquiryProductCategory[];
  readonly estimatedVolume: VolumeRange;
  readonly message: string;
}

export type VolumeRange =
  | 'under-100'
  | '100-500'
  | '500-1000'
  | '1000-5000'
  | 'above-5000';

export interface FormValidationResult {
  readonly isValid: boolean;
  readonly errors: ReadonlyMap<keyof InquiryFormData, string>;
}

export interface FormSubmissionResult {
  readonly success: boolean;
  readonly message: string;
  readonly errorCode?: FormErrorCode;
}

export type FormErrorCode =
  | 'VALIDATION_FAILED'
  | 'NETWORK_ERROR'
  | 'RATE_LIMITED';
