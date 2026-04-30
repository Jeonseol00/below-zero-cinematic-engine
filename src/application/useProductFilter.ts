/**
 * BC2: Product Catalog — Product Filtering Hook
 * Application layer: filters product list by category.
 *
 * Complexity Analysis:
 *   setCategory():
 *     Time  : O(n) where n = total products (Array.filter)
 *     Space : O(n) worst case (all products match)
 *     n is bounded (Below Zero has ~6 product categories) → effectively O(1)
 */

import { useState, useMemo, useCallback } from 'react';
import type { Product, ProductCategory } from '@domain/product/types';

export interface UseProductFilterReturn {
  readonly filteredProducts: readonly Product[];
  readonly activeCategory: ProductCategory | 'all';
  readonly categories: readonly ProductCategory[];
  setCategory: (category: ProductCategory | 'all') => void;
}

export function useProductFilter(
  products: readonly Product[]
): UseProductFilterReturn {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(
    'all'
  );

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return Array.from(unique).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const setCategory = useCallback((category: ProductCategory | 'all') => {
    setActiveCategory(category);
  }, []);

  return {
    filteredProducts,
    activeCategory,
    categories,
    setCategory,
  };
}
