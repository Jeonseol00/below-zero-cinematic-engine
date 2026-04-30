/**
 * BC3: Inquiry Funnel — Formspree Adapter
 * Infrastructure layer: submits inquiry form data to Formspree.
 *
 * Implements IFormSubmitter interface from ALPHA's contract.
 * Only imports from domain/ (types) — no cross-layer violations.
 *
 * Complexity Analysis:
 *   submit():
 *     Time  : O(1) — single HTTP POST
 *     Space : O(1) — fixed payload size
 *
 * Resource Profile:
 *   RAM        : < 1MB per submission
 *   CPU        : Low (serialization only)
 *   Network    : 1 external call (Formspree API)
 *   DB         : 0 queries
 */

import type {
  InquiryFormData,
  FormSubmissionResult,
  FormErrorCode,
} from '@domain/inquiry/types';

export interface IFormSubmitter {
  submit(data: InquiryFormData): Promise<FormSubmissionResult>;
}

const FORMSPREE_ENDPOINT = import.meta.env.PUBLIC_FORMSPREE_ENDPOINT || '';
const REQUEST_TIMEOUT_MS = 10_000;

export class FormspreeSubmitter implements IFormSubmitter {
  private readonly endpoint: string;

  constructor(endpoint?: string) {
    this.endpoint = endpoint || FORMSPREE_ENDPOINT;
  }

  async submit(data: InquiryFormData): Promise<FormSubmissionResult> {
    if (!this.endpoint) {
      return {
        success: false,
        message: 'Form endpoint belum dikonfigurasi. Silakan hubungi via WhatsApp.',
        errorCode: 'NETWORK_ERROR',
      };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const payload = {
        name: data.name.trim(),
        company: data.company.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        productInterest: data.productInterest.join(', '),
        estimatedVolume: this.formatVolume(data.estimatedVolume),
        message: data.message.trim(),
        _subject: `Inquiry dari ${data.company.trim()} — Below Zero`,
      };

      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.ok) {
        return {
          success: true,
          message: 'Terima kasih! Inquiry Anda telah terkirim. Tim kami akan menghubungi dalam 1x24 jam.',
        };
      }

      if (response.status === 429) {
        return {
          success: false,
          message: 'Terlalu banyak pengiriman. Silakan coba lagi dalam beberapa menit.',
          errorCode: 'RATE_LIMITED',
        };
      }

      return {
        success: false,
        message: 'Gagal mengirim inquiry. Silakan coba lagi atau hubungi via WhatsApp.',
        errorCode: 'NETWORK_ERROR',
      };
    } catch (error: unknown) {
      const errorCode: FormErrorCode =
        error instanceof DOMException && error.name === 'AbortError'
          ? 'NETWORK_ERROR'
          : 'NETWORK_ERROR';

      return {
        success: false,
        message: 'Koneksi gagal. Periksa jaringan Anda atau hubungi via WhatsApp.',
        errorCode,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private formatVolume(volume: string): string {
    const labels: Record<string, string> = {
      'under-100': '< 100 pcs/hari',
      '100-500': '100–500 pcs/hari',
      '500-1000': '500–1.000 pcs/hari',
      '1000-5000': '1.000–5.000 pcs/hari',
      'above-5000': '> 5.000 pcs/hari',
    };
    return labels[volume] || volume;
  }
}
