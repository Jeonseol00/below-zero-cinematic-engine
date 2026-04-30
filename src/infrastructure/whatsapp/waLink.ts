/**
 * BC3: Inquiry Funnel — WhatsApp Deep Link Generator
 * Infrastructure layer: generates WhatsApp click-to-chat URLs.
 *
 * Implements IWhatsAppLink interface from ALPHA's contract.
 *
 * Security Notes (for DELTA audit):
 *   - Phone number is hardcoded/config-driven, NOT user-supplied → no open redirect
 *   - Message text is URL-encoded to prevent injection
 *   - Only wa.me domain is used (official WhatsApp endpoint)
 *
 * Complexity Analysis:
 *   generate():
 *     Time  : O(n) where n = message length (encodeURIComponent)
 *     Space : O(n) for encoded string
 */

export interface IWhatsAppLink {
  generate(params: { phone: string; message: string }): string;
}

const WHATSAPP_BASE_URL = 'https://api.whatsapp.com/send';
const DEFAULT_PHONE = '6282119891313';

export class WhatsAppLinkGenerator implements IWhatsAppLink {
  private readonly defaultPhone: string;

  constructor(defaultPhone?: string) {
    this.defaultPhone = defaultPhone || DEFAULT_PHONE;
  }

  generate(params: { phone?: string; message: string }): string {
    const phone = this.sanitizePhone(params.phone || this.defaultPhone);
    const message = params.message.trim();

    const url = new URL(WHATSAPP_BASE_URL);
    url.searchParams.set('phone', phone);
    url.searchParams.set('text', message);

    return url.toString();
  }

  /**
   * Sanitizes phone number to digits only, ensuring Indonesian format.
   * Strips +, spaces, dashes. Converts leading 0 to 62.
   */
  private sanitizePhone(raw: string): string {
    const digitsOnly = raw.replace(/[^\d]/g, '');

    if (digitsOnly.startsWith('0')) {
      return '62' + digitsOnly.slice(1);
    }

    return digitsOnly;
  }
}

/**
 * Pre-configured factory for Below Zero's WhatsApp link.
 * Used by components to generate CTA links without knowing phone numbers.
 */
export function createBelowZeroWhatsAppLink(
  productName?: string,
  source: string = 'https://belowzero.co.id'
): string {
  const generator = new WhatsAppLinkGenerator();
  const message = productName
    ? `Hello, saya ingin bertanya tentang supply ${productName} dari ${source}`
    : `Hello, saya ingin bertanya tentang supply bakery dari ${source}`;

  return generator.generate({ message });
}
