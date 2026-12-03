"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Progressive enhancement only:
 * - sections already on screen are never hidden (no flash, no LCP delay);
 * - nothing happens without JavaScript or with "reduce motion" switched on.
 */
export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, main > div > section")).filter(
      (el) => !el.dataset.reveal && el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.reveal = "shown";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    for (const el of sections) {
      el.dataset.reveal = "pending";
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
