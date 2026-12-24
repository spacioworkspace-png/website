"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays each child's motion once, as it scrolls into view (see motion.css).
 * The finished state is what the HTML shows, so nothing is hidden without JavaScript,
 * with reduced motion, or for children already on screen when the page loads.
 */
export function PlayInView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          const item = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            item.dataset.play = "wait";
            continue;
          }
          observer.unobserve(item);
          if (item.dataset.play === "wait") {
            item.style.setProperty("--play-delay", `${order++ * 110}ms`);
            item.dataset.play = "go";
          }
        }
      },
      { threshold: 0.25 }
    );
    for (const item of list.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
