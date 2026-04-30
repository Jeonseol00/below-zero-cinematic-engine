/**
 * BC4: Content Engine — Domain Types
 * Blog articles, FAQ items, and author definitions.
 *
 * PURE DOMAIN — zero external imports.
 * Implements ALPHA interface contract exactly.
 */

export interface Article {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly author: string;
  readonly publishedAt: string;
  readonly category: ArticleCategory;
  readonly coverImage: string;
  readonly readingTime: number;
}

export type ArticleCategory =
  | 'produk'
  | 'industri'
  | 'tips'
  | 'berita';

export interface FAQItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly category: FAQCategory;
}

export type FAQCategory =
  | 'produk'
  | 'pemesanan'
  | 'pengiriman'
  | 'kualitas';
