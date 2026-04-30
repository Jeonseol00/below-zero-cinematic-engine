/**
 * BC1: Brand Showcase — Domain Types
 * Below Zero company identity, certifications, and production stats.
 *
 * PURE DOMAIN — zero external imports.
 * Implements ALPHA interface contract exactly.
 */

export interface CompanyInfo {
  readonly name: string;
  readonly tagline: string;
  readonly foundedYear: number;
  readonly parentCompany: string;
  readonly address: string;
  readonly phone: string;
  readonly email: string;
  readonly whatsapp: string;
  readonly socials: readonly SocialLink[];
}

export interface SocialLink {
  readonly platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin';
  readonly url: string;
}

export interface Certification {
  readonly id: string;
  readonly name: string;
  readonly issuer: string;
  readonly icon: string;
}

export interface ProductionStat {
  readonly label: string;
  readonly value: string;
  readonly suffix?: string;
}
