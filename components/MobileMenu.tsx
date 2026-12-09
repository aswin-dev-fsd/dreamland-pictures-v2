"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { divisions, display, whatsappHref, mailHref } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen(true)}>
        Menu
      </button>
      {open && (
        <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <button ref={closeRef} type="button" className="close" onClick={() => setOpen(false)}>
            Close
          </button>
          <Link className="big" href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link className="big" href="/collection" onClick={() => setOpen(false)}>Work</Link>
          <Link className="big" href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link className="big" href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <div style={{ marginTop: 20 }}>
            {divisions.map((d) => (
              <Link key={d.key} className="div-link" href={d.href} onClick={() => setOpen(false)}>
                <i style={{ background: d.color }} /> {d.name} — {d.label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: "auto", display: "flex", gap: 16, flexWrap: "wrap", fontSize: 15 }}>
            <a href={whatsappHref()}>WhatsApp {display.whatsapp}</a>
            <a href={mailHref}>{display.email}</a>
          </div>
        </div>
      )}
    </>
  );
}
