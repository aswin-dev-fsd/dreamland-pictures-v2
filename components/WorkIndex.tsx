"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, divisionTag, type Division } from "@/content/projects";
import { Media } from "./Bits";

type Filter = Division | "all";

const FILTERS: { label: string; key: Filter; color?: string }[] = [
  { label: "All", key: "all" },
  { label: "Branding", key: "form", color: "var(--form)" },
  { label: "Digital", key: "build", color: "var(--build)" },
  { label: "Marketing", key: "reach", color: "var(--reach)" },
  { label: "Films", key: "production", color: "var(--production)" },
];

// Bento rhythm for the grid view: 7/5, 5/7, 4/4/4, repeating.
const RHYTHM = [7, 5, 5, 7, 4, 4, 4];

const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.division === f).length);

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [hover, setHover] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Read ?division= on load; keep the URL in sync after.
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("division");
    if (d && FILTERS.some((f) => f.key === d)) setFilter(d as Filter);
  }, []);

  const pick = (f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("division");
    else url.searchParams.set("division", f);
    window.history.replaceState(null, "", url);
  };

  const list = filter === "all" ? projects : projects.filter((p) => p.division === filter);

  const move = (e: MouseEvent) => {
    const el = previewRef.current;
    if (el) el.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
  };

  return (
    <>
      <div className="work-bar">
        <div className="work-filters" role="group" aria-label="Filter by division">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className="chip work-chip" aria-pressed={filter === f.key} onClick={() => pick(f.key)}>
              {f.color && <i className="chip-dot" style={{ background: f.color }} aria-hidden="true" />}
              {f.label}
              <span className="work-count">{count(f.key)}</span>
            </button>
          ))}
        </div>
        <div className="work-view" role="group" aria-label="View">
          <button type="button" className="chip" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button>
          <button type="button" className="chip" aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{list.length} projects shown</p>

      {list.length === 0 ? (
        <div className="work-empty card">
          <div className="display" style={{ fontSize: 26 }}>Strategy &amp; marketing stories — coming soon.</div>
          <p className="muted" style={{ margin: "8px 0 0" }}>Our REACH case studies are being written up. Meanwhile, explore the rest of our work.</p>
          <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: 18 }} onClick={() => pick("all")}>Show all work</button>
        </div>
      ) : view === "grid" ? (
        <div className="g12 work-grid" key={filter}>
          {list.map((p, i) => {
            const tag = divisionTag[p.division];
            return (
              <Link key={p.slug} href={`/collection/${p.slug}`} className={`tile work-card span-${RHYTHM[i % RHYTHM.length]}`} style={{ animationDelay: `${i * 50}ms` }}>
                <Media label={p.media} className="work-media" />
                <div className="work-meta">
                  <div>
                    <div className="display work-title">{p.title}</div>
                    <div className="muted work-cat">{p.category}</div>
                  </div>
                  <span className="archive-tag" style={{ background: tag.bg, color: tag.ink }}>{tag.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="work-list" key={`l-${filter}`} onMouseMove={move} onMouseLeave={() => setHover(null)}>
          {list.map((p, i) => {
            const tag = divisionTag[p.division];
            return (
              <Link key={p.slug} href={`/collection/${p.slug}`} className="tile work-row" onMouseEnter={() => setHover(p.slug)} onFocus={() => setHover(null)}>
                <span className="mono work-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="display work-row-title">{p.title}</span>
                <span className="muted work-row-cat hide-m">{p.category}</span>
                <span className="archive-tag" style={{ background: tag.bg, color: tag.ink }}>{tag.name}</span>
                <span aria-hidden="true" className="work-arrow">→</span>
              </Link>
            );
          })}
          <div ref={previewRef} className={`work-preview${hover ? " on" : ""}`} aria-hidden="true">
            {hover && <Media label={projects.find((p) => p.slug === hover)!.media} ratio="4 / 5" />}
          </div>
        </div>
      )}
    </>
  );
}
