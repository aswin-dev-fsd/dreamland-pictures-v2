"use client";

import Link from "next/link";
import { useState } from "react";

// FORM palettes — "Magenta pop" became "Lime pop" when FORM moved from pink to green (2026-12-09).
const PALETTES = [
  { label: "Lime pop", a: "#C8F03C", at: "#141414", b: "#141414", bt: "#C8F03C" },
  { label: "Sunflower", a: "#FFC83D", at: "#141414", b: "#141414", bt: "#FFC83D" },
  { label: "Violet night", a: "#7B3CFF", at: "#FFFFFF", b: "#1B1033", bt: "#FFFFFF" },
  { label: "Mono", a: "#141414", at: "#FFFFFF", b: "#ECE8E1", bt: "#141414" },
  { label: "Earth", a: "#BC684E", at: "#FFFFFF", b: "#B4B995", bt: "#16301F" },
];

export function BrandPlayground() {
  const [raw, setRaw] = useState("Dreamland");
  const [pal, setPal] = useState(0);
  const cur = PALETTES[pal];
  const name = raw.trim() || "Your brand";
  const handle = name.toLowerCase().replace(/[^a-z0-9]/g, "") || "brand";
  const A = { background: cur.a, color: cur.at };
  const B = { background: cur.b, color: cur.bt };

  return (
    <>
      <div className="pg-controls stack-m">
        <label htmlFor="pg-name" className="sr-only">Your brand name</label>
        <input id="pg-name" className="pg-input" type="text" maxLength={24} value={raw}
          onChange={(e) => setRaw(e.target.value)} placeholder="Type your brand name" />
        <div className="pg-swatches" role="radiogroup" aria-label="Palette">
          {PALETTES.map((p, i) => (
            <button key={p.label} type="button" role="radio" aria-checked={i === pal} aria-label={p.label}
              className="pg-swatch" onClick={() => setPal(i)}
              style={{ background: `linear-gradient(135deg, ${p.a} 50%, ${p.b} 50%)`, borderColor: i === pal ? "#141414" : "#fff" }} />
          ))}
        </div>
      </div>
      <div className="g12 pg-grid" aria-live="polite">
        <div className="span-8 pg-tile pg-word" style={A}>
          <span className="mono" style={{ opacity: .75 }}>WORDMARK</span>
          <div className="display pg-wordmark">{name}</div>
        </div>
        <div className="span-4 pg-tile pg-center" style={B}>
          <div className="pg-mono display" style={A}>{name.charAt(0).toUpperCase()}</div>
        </div>
        <div className="span-6 pg-tile pg-center" style={{ background: "#F4F1EC" }}>
          <div className="pg-card" style={A}>
            <div className="display" style={{ fontSize: 26 }}>{name}</div>
            <div style={{ fontSize: 12, opacity: .85 }}>Founder · hello@{handle}.com</div>
          </div>
        </div>
        <div className="span-6 pg-tile pg-center" style={B}>
          <div className="pg-post" style={A}>
            <div style={{ fontSize: 11, opacity: .8 }}>@{handle}</div>
            <div className="display" style={{ fontSize: 28, lineHeight: 1.05 }}>Hello, world. We&rsquo;re {name}.</div>
          </div>
        </div>
      </div>
      <div className="center" style={{ marginTop: 32 }}>
        <Link href={`/contact?service=form&msg=${encodeURIComponent(`Brand name: ${name}`)}`} className="btn btn-dark">
          Love it? Let&rsquo;s make it real →
        </Link>
      </div>
    </>
  );
}
