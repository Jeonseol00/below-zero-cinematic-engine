/**
 * BC2: Product Catalog — Domain Types
 * Below Zero baked goods product definitions.
 *
 * PURE DOMAIN — zero external imports.
 * Implements ALPHA interface contract exactly.
 */

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly category: ProductCategory;
  readonly description: string;
  readonly shortDesc: string;
  readonly variants: readonly ProductVariant[];
  readonly thumbnailUrl: string;
  readonly heroImageUrl: string;
  readonly features: readonly string[];
  readonly servingMethod: string;
}

export type ProductCategory =
  | 'croissant'
  | 'donat'
  | 'salt-bread'
  | 'puff-pastry'
  | 'sandwich'
  | 'cake';

export interface ProductVariant {
  readonly name: string;
  readonly imageUrl?: string;
}
