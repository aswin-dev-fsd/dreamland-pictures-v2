"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const SQUARES = [
  { key: "form", name: "FORM", label: "Branding & Design", promise: "Shape the Idea.", need: "A brand needs an identity.", href: "/capabilities/form", logo: "var(--plum)", cls: "fs-form" },
  { key: "build", name: "BUILD", label: "Digital & Technology", promise: "Make it Real.", need: "An idea needs a platform.", href: "/capabilities/build", logo: "var(--dl-blue)", cls: "fs-build" },
  { key: "reach", name: "REACH", label: "Strategy & Marketing", promise: "Take it Further.", need: "A business needs direction.", href: "/capabilities/reach", logo: "var(--sage)", cls: "fs-reach" },
  { key: "production", name: "PRODUCTION", label: "Films & Visual Storytelling", promise: "Bring it to Life.", need: "A story needs a voice.", href: "/capabilities/production", logo: "var(--terracotta)", cls: "fs-prod" },
];

/**
 * About: the logo's four squares start together, separate as you scroll and grow
 * into one card per division, then lock back into the 2×2 mark.
 * Static 2×2 cards on small screens and with reduced motion.
 */
export function FourSquares() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqSmall = window.matchMedia("(max-width: 820px)");
    let raf = 0;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const update = () => {
      raf = 0;
      if (mqMotion.matches || mqSmall.matches) {
        el.dataset.static = "true";
        el.style.setProperty("--s", "1");
        el.dataset.cards = "true";
        return;
      }
      delete el.dataset.static;
      const r = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
      // 0–0.35 open · 0.35–0.7 hold as cards · 0.7–1 lock back into the mark
      const s = p < 0.35 ? ease(p / 0.35) : p < 0.7 ? 1 : 1 - ease((p - 0.7) / 0.3);
      el.style.setProperty("--s", s.toFixed(4));
      // Card text (and its link) only exists for people and keyboards once the cards are open
      if (s > 0.6) el.dataset.cards = "true";
      else delete el.dataset.cards;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="fs" aria-label="Our four divisions">
      <div className="fs-sticky">
        <div className="fs-copy">
          <p className="display fs-line">At Dreamland Pictures, we bring these possibilities together through <span className="hi">four creative divisions.</span></p>
          <p className="muted fs-sub">Our approach is rooted in curiosity, collaboration and the belief that good ideas deserve thoughtful execution.</p>
        </div>
        <div className="fs-stage">
          {SQUARES.map((q, i) => (
            <div key={q.key} className={`fs-sq ${q.cls}`} style={{ ["--col" as string]: i % 2, ["--row" as string]: Math.floor(i / 2), ["--logo" as string]: q.logo }}>
              <div className="fs-fill" aria-hidden="true" />
              <div className="fs-content">
                <div className="mono fs-num">0{i + 1} · {q.label.toUpperCase()}</div>
                <div className="display fs-name">{q.name}</div>
                <div className="display fs-promise">{q.promise}</div>
                <p className="fs-need">{q.need}</p>
                <Link href={q.href} className="fs-go">Explore →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
