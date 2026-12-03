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
    document.documentElement.classList.add("js-motion");

    // Lines and counters animate once when they come into view (including ones already on screen).
    const drawIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.drawn = "true";
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          drawIo.unobserve(el);
        }
      },
      { threshold: 0.25 },
    );
    document.querySelectorAll<HTMLElement>("[data-draw]:not([data-drawn])").forEach((el) => drawIo.observe(el));
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, main > div > section")).filter(
      (el) => !el.dataset.reveal && el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    if (!sections.length) return () => drawIo.disconnect();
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
    return () => {
      io.disconnect();
      drawIo.disconnect();
    };
  }, [pathname]);
  return null;
}

/** Counts a number up to its final value (already rendered in the HTML, so no-JS and SEO see the real figure). */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || target <= 0) return;
  const duration = 1200;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
}
