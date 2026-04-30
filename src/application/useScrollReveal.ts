/**
 * Application: Scroll Reveal Animation Hook
 * Uses IntersectionObserver for performant scroll-triggered animations.
 *
 * Complexity Analysis:
 *   Time  : O(1) per intersection callback
 *   Space : O(1) per observed element
 *   CPU   : Low — browser-native IntersectionObserver, no JS scroll listeners
 */

import { useEffect, useRef, useState } from 'react';

export interface UseScrollRevealOptions {
  readonly threshold?: number;
  readonly rootMargin?: string;
  readonly triggerOnce?: boolean;
}

export interface UseScrollRevealReturn {
  readonly ref: React.RefObject<HTMLElement | null>;
  readonly isVisible: boolean;
}

const DEFAULT_OPTIONS: Required<UseScrollRevealOptions> = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px',
  triggerOnce: true,
};

export function useScrollReveal(
  options?: UseScrollRevealOptions
): UseScrollRevealReturn {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const merged = { ...DEFAULT_OPTIONS, ...options };

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (merged.triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!merged.triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold: merged.threshold,
        rootMargin: merged.rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [merged.threshold, merged.rootMargin, merged.triggerOnce]);

  return { ref, isVisible };
}
