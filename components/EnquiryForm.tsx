"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent } from "react";
import { whatsappHref } from "@/lib/site";
import { LogoMark } from "./Shell";
import "./enquiry.css";

const SERVICES = [
  { label: "Branding", key: "form", color: "var(--form)", hint: "Tell us about your business and what your brand needs…" },
  { label: "Websites & Software", key: "build", color: "var(--build)", hint: "What should the website, platform or tool do for your business?…" },
  { label: "Marketing", key: "reach", color: "var(--reach)", hint: "Where is your brand today and where do you want it to grow?…" },
  { label: "Films", key: "production", color: "var(--production)", hint: "What story do you want to tell, and where will it be used?…" },
  { label: "Something else", key: "general", color: "#a4a4b0", hint: "Tell us what you have in mind…" },
] as const;
const BUDGETS = ["Under ₹50K", "₹50K–1.5L", "₹1.5L–5L", "₹5L–15L", "₹15L+", "Not sure yet"];
const TIMES = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];

type Field = "name" | "email" | "phone" | "service" | "details";
type Values = { name: string; email: string; phone: string; details: string };

function check(v: Values, svc: string[]): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please add an email so we can reply.";
  if (v.phone.replace(/\D/g, "").length < 7) e.phone = "Please add a phone or WhatsApp number.";
  if (svc.length === 0) e.service = "Pick at least one service.";
  if (v.details.trim().length < 10) e.details = "A line or two about your project helps us reply properly.";
  if (v.details.length > 2000) e.details = "Please keep it under 2000 characters.";
  return e;
}

export function EnquiryForm({
  service = "general",
  variant = "full",
  readParams = false,
}: {
  service?: string;
  variant?: "full" | "compact";
  readParams?: boolean;
}) {
  const id = useId();
  const initial = SERVICES.find((s) => s.key === service);
  const [svc, setSvc] = useState<string[]>(initial && initial.key !== "general" ? [initial.label] : []);
  const [v, setV] = useState<Values>({ name: "", email: "", phone: "", details: "" });
  const [onWhatsApp, setOnWhatsApp] = useState(true);
  const [budget, setBudget] = useState("");
  const [time, setTime] = useState("");
  const [extras, setExtras] = useState(variant === "full");
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [hp, setHp] = useState("");

  // Prefill from ?service= and ?msg= (Brand Playground, Lab tiles, film tabs, quick-start cards)
  useEffect(() => {
    if (!readParams) return;
    const q = new URLSearchParams(window.location.search);
    const s = SERVICES.find((x) => x.key === q.get("service"));
    if (s && s.key !== "general") setSvc([s.label]);
    const msg = q.get("msg");
    if (msg) setV((p) => ({ ...p, details: msg.slice(0, 2000) }));
  }, [readParams]);

  const errors = check(v, svc);
  const show = (f: Field) => (touched[f] ? errors[f] : undefined);
  const first = SERVICES.find((s) => svc.includes(s.label)) ?? SERVICES[4];

  const set = (f: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [f]: e.target.value }));
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, service: true, details: true });
    if (Object.keys(errors).length) {
      const firstBad = (["name", "phone", "email", "service", "details"] as Field[]).find((f) => errors[f]);
      document.getElementById(`${id}-${firstBad}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v,
          onWhatsApp,
          services: svc,
          budget,
          timeline: time,
          sourcePage: window.location.pathname,
          utm: Object.fromEntries([...params].filter(([k]) => k.startsWith("utm_"))),
          company_website: hp,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    const firstName = v.name.trim().split(" ")[0] || "there";
    return (
      <div className={`enq enq-${variant} enq-done`} role="status">
        <LogoMark size={28} />
        <h2 className="display" style={{ fontSize: 34, marginTop: 22 }}>Thank you, {firstName}.</h2>
        <p className="muted" style={{ margin: "10px auto 0", maxWidth: 420 }}>
          Your enquiry about {svc.join(", ")}
          {budget ? ` (${budget}` : ""}
          {budget && time ? `, ${time})` : budget ? ")" : time ? ` (${time})` : ""} is with us. We&rsquo;ll reply within [1 working day].
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 26, flexWrap: "wrap" }}>
          <a href={whatsappHref(svc[0])} className="btn btn-wa">Chat on WhatsApp now</a>
          <Link href="/collection" className="btn btn-ghost">See our work</Link>
        </div>
      </div>
    );
  }

  return (
    <form className={`enq enq-${variant}`} onSubmit={submit} noValidate>
      {variant === "full" && <h2 className="display enq-title">Tell us about your project</h2>}

      <div className="enq-row">
        <label className="field" htmlFor={`${id}-name`}>
          Name *
          <input id={`${id}-name`} className="input" type="text" autoComplete="name" placeholder="Your name"
            value={v.name} onChange={set("name")} onBlur={blur("name")} maxLength={80}
            aria-invalid={!!show("name")} aria-describedby={`${id}-name-e`} />
          <span id={`${id}-name-e`} className="err" aria-live="polite">{show("name")}</span>
        </label>
        <label className="field" htmlFor={`${id}-phone`}>
          Phone / WhatsApp *
          <input id={`${id}-phone`} className="input" type="tel" autoComplete="tel" placeholder="+91"
            value={v.phone} onChange={set("phone")} onBlur={blur("phone")}
            aria-invalid={!!show("phone")} aria-describedby={`${id}-phone-e`} />
          <span id={`${id}-phone-e`} className="err" aria-live="polite">{show("phone")}</span>
        </label>
      </div>
      <label className="toggle">
        <input type="checkbox" checked={onWhatsApp} onChange={(e) => setOnWhatsApp(e.target.checked)} />
        <span>I&rsquo;m on WhatsApp</span>
      </label>

      <label className="field" htmlFor={`${id}-email`}>
        Email *
        <input id={`${id}-email`} className="input" type="email" autoComplete="email" placeholder="you@company.com"
          value={v.email} onChange={set("email")} onBlur={blur("email")}
          aria-invalid={!!show("email")} aria-describedby={`${id}-email-e`} />
        <span id={`${id}-email-e`} className="err" aria-live="polite">{show("email")}</span>
      </label>

      <fieldset className="enq-set">
        <legend className="field">I need help with *</legend>
        <div className="chips" id={`${id}-service`} tabIndex={-1}>
          {SERVICES.map((s) => {
            const on = svc.includes(s.label);
            return (
              <button key={s.label} type="button" className="chip chip-svc" aria-pressed={on}
                onClick={() => {
                  setSvc(on ? svc.filter((x) => x !== s.label) : [...svc, s.label]);
                  setTouched((t) => ({ ...t, service: true }));
                }}>
                <i className="chip-dot" style={{ background: s.color }} aria-hidden="true" />
                {s.label}
              </button>
            );
          })}
        </div>
        <span className="err" aria-live="polite">{show("service")}</span>
      </fieldset>

      <label className="field" htmlFor={`${id}-details`}>
        Project details *
        <textarea id={`${id}-details`} className="input" rows={variant === "full" ? 4 : 3} placeholder={first.hint}
          value={v.details} onChange={set("details")} onBlur={blur("details")} maxLength={2000}
          aria-invalid={!!show("details")} aria-describedby={`${id}-details-e`} style={{ resize: "vertical" }} />
        <span id={`${id}-details-e`} className="err" aria-live="polite">{show("details")}</span>
      </label>

      {!extras ? (
        <button type="button" className="enq-more" onClick={() => setExtras(true)}>
          + Add budget &amp; timeline (optional)
        </button>
      ) : (
        <>
          <fieldset className="enq-set">
            <legend className="field">Budget (optional)</legend>
            <div className="chips">
              {BUDGETS.map((b) => (
                <button key={b} type="button" className="chip" aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="enq-set">
            <legend className="field">Timeline (optional)</legend>
            <div className="chips">
              {TIMES.map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={time === t} onClick={() => setTime(time === t ? "" : t)}>{t}</button>
              ))}
            </div>
          </fieldset>
        </>
      )}

      {/* Honeypot: hidden from people, bots fill it */}
      <input type="text" name="company_website" value={hp} onChange={(e) => setHp(e.target.value)}
        tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />

      {status === "error" && (
        <p className="err" role="alert" style={{ margin: 0 }}>
          Something went wrong on our side — try again or <a href={whatsappHref(svc[0])} style={{ textDecoration: "underline" }}>message us on WhatsApp</a>.
        </p>
      )}

      <button type="submit" className={`btn enq-submit${status === "sending" ? " is-sending" : ""}`} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry →"}
      </button>
    </form>
  );
}
