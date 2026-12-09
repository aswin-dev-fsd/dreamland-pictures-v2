"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * FORM section two: the section locks in place while you scroll and the
 * images rise up one after another. When the last one has landed, the page
 * scrolls on. Below 820px or with reduced motion, the images simply sit in place.
 *
 * Each child gets --l (0 → 1), its own rise progress, as a CSS variable.
 */
export function PinnedRise({ children, count, label }: { children: ReactNode; count: number; label: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqSmall = window.matchMedia("(max-width: 820px)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (mqMotion.matches || mqSmall.matches) {
        el.style.setProperty("--q", "1");
        el.dataset.static = "true";
        return;
      }
      delete el.dataset.static;
      const r = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
      // Images rise during the first 85% of the lock, then hold briefly.
      const q = Math.min(1, p / 0.85) * count;
      el.style.setProperty("--q", q.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mqMotion.addEventListener("change", onScroll);
    mqSmall.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mqMotion.removeEventListener("change", onScroll);
      mqSmall.removeEventListener("change", onScroll);
    };
  }, [count]);

  return (
    <section ref={ref} className="pin" style={{ ["--n" as string]: count }} aria-label={label}>
      <div className="pin-sticky">{children}</div>
    </section>
  );
}
