/**
 * Infrastructure: Google Analytics 4 Integration
 * Lightweight GA4 event tracking for static Astro site.
 *
 * Security Notes (for DELTA audit):
 *   - NO PII (email, phone, name) is ever sent to analytics
 *   - Only page paths, event categories, and anonymous conversion types
 *   - GA measurement ID is a public value (safe in client bundle)
 *
 * Complexity Analysis:
 *   All functions: O(1) — direct gtag() calls, no computation
 */

export interface IAnalyticsTracker {
  trackPageView(path: string): void;
  trackEvent(event: AnalyticsEvent): void;
  trackConversion(conversionType: ConversionType): void;
}

export interface AnalyticsEvent {
  readonly category: string;
  readonly action: string;
  readonly label?: string;
  readonly value?: number;
}

export type ConversionType =
  | 'form_submit'
  | 'whatsapp_click'
  | 'product_view';

type GtagCommand = 'config' | 'event' | 'js';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: [GtagCommand, ...unknown[]]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '';

function gtag(...args: [GtagCommand, ...unknown[]]): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

export const analytics: IAnalyticsTracker = {
  trackPageView(path: string): void {
    if (!GA_MEASUREMENT_ID) return;
    gtag('config', GA_MEASUREMENT_ID, {
      page_path: path,
    });
  },

  trackEvent(event: AnalyticsEvent): void {
    if (!GA_MEASUREMENT_ID) return;
    gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
    });
  },

  trackConversion(conversionType: ConversionType): void {
    if (!GA_MEASUREMENT_ID) return;
    gtag('event', 'conversion', {
      event_category: 'engagement',
      event_label: conversionType,
    });
  },
};
