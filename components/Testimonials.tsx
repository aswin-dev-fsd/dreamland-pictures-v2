"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { quote: "[Client quote — add a real testimonial about working with Dreamland.]", name: "[Client name]", role: "[Role, Company]" },
  { quote: "[Second client quote — a short line about the result of the project.]", name: "[Client name]", role: "[Role, Company]" },
  { quote: "[Third client quote — what it felt like to work with the team.]", name: "[Client name]", role: "[Role, Company]" },
];
const DELAY = 6000;

/** Testimonial card that changes automatically. Pauses on hover/focus and with the pause button. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (paused || hover) return;
    const id = setTimeout(() => setI((n) => (n + 1) % ITEMS.length), DELAY);
    return () => clearTimeout(id);
  }, [i, paused, hover]);

  const t = ITEMS[i];
  return (
    <div
      className="testi"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="What clients say"
    >
      <div key={i} className="testi-card card" aria-live={paused ? "polite" : "off"}>
        <div className="testi-stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p className="testi-quote">{t.quote}</p>
        <div className="testi-who">
          <div className="testi-avatar" role="img" aria-label="Client photo (placeholder)" />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{t.name}</div>
            <div className="muted" style={{ fontSize: 13 }}>{t.role}</div>
          </div>
        </div>
        {!paused && !hover && <span className="testi-timer" style={{ animationDuration: `${DELAY}ms` }} aria-hidden="true" />}
      </div>
      <div className="testi-controls">
        {ITEMS.map((_, k) => (
          <button key={k} type="button" className={`testi-dot${k === i ? " on" : ""}`} aria-label={`Show testimonial ${k + 1}`}
            aria-current={k === i} onClick={() => setI(k)} />
        ))}
        <button type="button" className="testi-pause" onClick={() => setPaused((p) => !p)}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
