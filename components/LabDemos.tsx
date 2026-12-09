"use client";

import { useState } from "react";

const SWATCHES = [
  { label: "Dusty blue", c: "#7C93AE" },
  { label: "Sand", c: "#CDB693" },
  { label: "Sage", c: "#A3AD88" },
];

export function Visualizer() {
  const [sw, setSw] = useState(0);
  const cur = SWATCHES[sw];
  return (
    <>
      <div className="lab-head">
        <div>
          <div className="display lab-title">3D Product Visualizer</div>
          <div className="muted" style={{ fontSize: 14 }}>A new way to explore products in a visual environment.</div>
        </div>
        <div className="lab-swatches" role="radiogroup" aria-label="Floor tile">
          {SWATCHES.map((s, i) => (
            <button key={s.label} type="button" role="radio" aria-checked={i === sw} onClick={() => setSw(i)}
              className="lab-sw" style={{ borderColor: s.c, background: i === sw ? s.c : "transparent", color: i === sw ? "#06121C" : "var(--ink)" }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="vis-room">
        <div aria-hidden="true" className="vis-wall" />
        <div aria-hidden="true" className="vis-floor" style={{ backgroundColor: cur.c }} />
        <span className="mono vis-label">Floor tile · {cur.label}</span>
      </div>
    </>
  );
}

export function Calculator() {
  const [area, setArea] = useState(100);
  const [finish, setFinish] = useState(2);
  const estimate = Math.round(area * (0.8 + finish * 0.45));
  return (
    <>
      <div className="display lab-title">Cost Calculator</div>
      <div className="muted" style={{ fontSize: 14 }}>From an idea to an estimate.</div>
      <label className="lab-range">
        Floor area · {area} m²
        <input type="range" min={20} max={500} step={10} value={area} onChange={(e) => setArea(Number(e.target.value))} />
      </label>
      <label className="lab-range">
        Finish level · {finish} / 3
        <input type="range" min={1} max={3} step={1} value={finish} onChange={(e) => setFinish(Number(e.target.value))} />
      </label>
      <div className="calc-out" aria-live="polite">
        <div className="muted" style={{ fontSize: 12 }}>Indicative figure</div>
        <div className="display calc-n">{estimate.toLocaleString("en-IN")} <span>demo units</span></div>
        <div style={{ fontSize: 11, color: "var(--ink-3)" }}>Illustrative only</div>
      </div>
    </>
  );
}
