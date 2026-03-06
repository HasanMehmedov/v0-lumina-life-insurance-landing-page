"use client";

import { useState, useEffect, useRef, type RefObject } from "react";

interface UseScrollVisibilityOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Hook to detect when an element is visible in the viewport
 * Returns true when the element is NOT visible (scrolled past)
 */
export function useScrollVisibility(
  options: UseScrollVisibilityOptions = {}
): [RefObject<HTMLDivElement | null>, boolean] {
  const { threshold = 0, rootMargin = "0px" } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When element is NOT intersecting, it's hidden (scrolled past)
        setIsHidden(!entry.isIntersecting);
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return [ref, isHidden];
}

/**
 * Hook to detect scroll direction
 */
export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? "down" : "up";
      
      if (
        direction !== scrollDirection &&
        Math.abs(currentScrollY - lastScrollY) > 10
      ) {
        setScrollDirection(direction);
      }
      
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
      setScrollY(currentScrollY);
    };

    window.addEventListener("scroll", updateScrollDirection, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", updateScrollDirection);
    };
  }, [scrollDirection]);

  return { scrollDirection, scrollY };
}
