"use client";

import { useRef, useEffect } from "react";
import { useSpring } from "@react-spring/web";

interface UseScrollRevealOptions {
  rootMargin?: string;
  delay?: number;
  fromY?: number;
}

export function useScrollReveal({
  rootMargin = "-8% 0%",
  delay = 0,
  fromY = 48,
}: UseScrollRevealOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [springs, api] = useSpring(() => ({
    from: { opacity: 0, y: fromY },
    config: { tension: 170, friction: 34 },
  }));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => api.start({ opacity: 1, y: 0 }), delay);
          observer.unobserve(element);
        }
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [api, rootMargin, delay]);

  return { ref, springs };
}
