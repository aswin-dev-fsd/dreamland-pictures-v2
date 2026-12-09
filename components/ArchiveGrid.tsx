"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, divisionTag, type Division } from "@/content/projects";
import { Media } from "./Bits";

const FILTERS: { label: string; key: Division | "all" }[] = [
  { label: "All", key: "all" },
  { label: "Branding", key: "form" },
  { label: "Digital", key: "build" },
  { label: "Marketing", key: "reach" },
  { label: "Films", key: "production" },
];

// Placement in a 12-col × 2-row grid so the whole section fits one viewport.
const AREA = ["a-1", "a-2", "a-3", "a-4", "a-5", "a-6"];

export function ArchiveGrid() {
  const [f, setF] = useState<Division | "all">("all");
  return (
    <>
      <div className="archive-filters" role="group" aria-label="Filter work">
        {FILTERS.map((x) => (
          <button key={x.key} type="button" className="chip" aria-pressed={f === x.key} onClick={() => setF(x.key)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="archive-grid">
        {projects.map((p, i) => {
          const tag = divisionTag[p.division];
          const dim = f !== "all" && f !== p.division;
          return (
            <Link key={p.slug} href={`/collection/${p.slug}`} className={`archive-tile tile ${AREA[i]}${dim ? " is-dim" : ""}`} aria-hidden={dim || undefined} tabIndex={dim ? -1 : undefined}>
              <Media label={p.media} className="archive-media" />
              <div className="archive-cap">
                <div>
                  <div className="archive-title display">{p.title}</div>
                  <div className="archive-sum">{p.summary}</div>
                </div>
                <span className="archive-tag" style={{ background: tag.bg, color: tag.ink }}>{tag.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
