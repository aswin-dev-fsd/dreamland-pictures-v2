"use client";

import { useEffect, useState } from "react";

/** Sticky chapter list with a progress line; highlights the chapter in view. */
export function ChapterNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = items.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="chap-nav" aria-label="Chapters">
      <div className="chap-line" aria-hidden="true">
        <div style={{ transform: `scaleY(${(active + 1) / items.length})` }} />
      </div>
      <ol>
        {items.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} className={i === active ? "on" : undefined} aria-current={i === active ? "true" : undefined}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span> {c.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
