"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

const TABS = [
  { label: "A · Brand Films", short: "brand film", title: "A brand is more than what it makes. It’s everything behind it.", lead: "Visual narratives that introduce audiences to the purpose, people and personality behind a business.", ratio: "2.39 : 1", w: "100%", ar: "2.39 / 1", items: ["Brand storytelling", "Brand films", "Product-focused films", "Promotional brand videos"] },
  { label: "B · Corporate Films", short: "corporate film", title: "Behind every organisation is a story of ambition and progress.", lead: "People, infrastructure, processes and vision brought together to show who an organisation is.", ratio: "16 : 9", w: "100%", ar: "16 / 9", items: ["Corporate profile films", "Company introduction films", "Industrial films", "Institutional films"] },
  { label: "C · Factory & Process", short: "factory film", title: "From the first step to the finished creation.", lead: "The craftsmanship, people and precision behind production, brought to the screen.", ratio: "4 : 5", w: "62%", ar: "4 / 5", items: ["Factory walkthroughs", "Manufacturing process films", "Industrial documentation", "Behind-the-scenes films"] },
  { label: "D · Commercial & Product", short: "product shoot", title: "Make every detail worth looking at.", lead: "Visual content that highlights the product, captures attention and presents its value.", ratio: "1 : 1", w: "76%", ar: "1 / 1", items: ["Commercial advertisements", "Product films", "Product photography", "Promotional videos", "Social media video content"] },
];

/** Film categories as tabs; the frame morphs to each category's aspect ratio. */
export function FilmTabs() {
  const [i, setI] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = TABS[i];
  const L = "ABCD".charAt(i);

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setI(n);
    refs.current[n]?.focus();
  };

  return (
    <>
      <div className="film-tabs" role="tablist" aria-label="Film categories" onKeyDown={onKey}>
        {TABS.map((t, k) => (
          <button key={t.label} ref={(el) => { refs.current[k] = el; }} type="button" role="tab" id={`${id}-t${k}`}
            aria-selected={k === i} aria-controls={`${id}-p`} tabIndex={k === i ? 0 : -1}
            className={`film-tab${k === i ? " on" : ""}`} onClick={() => setI(k)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="g12 film-panel" role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${i}`}>
        <div className="span-7 film-frame-wrap">
          <div className="film-frame" style={{ width: c.w, aspectRatio: c.ar }}>
            <span className="mono film-code">DP · PRD · {L}0{i + 1}</span>
            <span className="mono film-ratio">{c.ratio}</span>
            <span aria-hidden="true" className="film-play">▶</span>
          </div>
        </div>
        <div className="span-5" key={i} style={{ animation: "film-in .6s var(--ease)" }}>
          <div className="mono" style={{ color: "var(--amber)" }}>CATEGORY {L}</div>
          <h3 className="display" style={{ fontSize: 36, lineHeight: 1.1, marginTop: 10 }}>{c.title}</h3>
          <p className="muted" style={{ margin: "12px 0 0" }}>{c.lead}</p>
          <div className="film-list">
            {c.items.map((t, k) => (
              <div key={t}><span className="mono">{L}.0{k + 1}</span>{t}</div>
            ))}
          </div>
          <Link href={`/contact?service=production&msg=${encodeURIComponent(`Planning a ${c.short}`)}`} className="btn btn-primary" style={{ marginTop: 22 }}>
            Plan a {c.short} →
          </Link>
        </div>
      </div>
    </>
  );
}
