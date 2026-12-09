import { NextResponse } from "next/server";

// Enquiry endpoint. Sends an email through Resend when RESEND_API_KEY and ENQUIRY_EMAIL are set.
// Without them it returns 503 so the form shows its error state with the WhatsApp fallback.

const hits = new Map<string, number[]>();
const LIMIT = 5; // per IP per hour

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const str = (x: unknown, max: number) => (typeof x === "string" ? x.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: pretend success for bots
  if (str(body.company_website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  if (recent.length >= LIMIT) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const name = str(body.name, 80);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const details = str(body.details, 2000);
  const services = Array.isArray(body.services) ? body.services.filter((s): s is string => typeof s === "string").slice(0, 5) : [];
  const budget = str(body.budget, 40);
  const timeline = str(body.timeline, 40);
  const sourcePage = str(body.sourcePage, 200);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 7 || !services.length || details.length < 10) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_EMAIL;
  if (!key || !to) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", name], ["Email", email], ["Phone", `${phone}${body.onWhatsApp ? " (on WhatsApp)" : ""}`],
    ["Services", services.join(", ")], ["Budget", budget || "—"], ["Timeline", timeline || "—"],
    ["Source page", sourcePage || "—"], ["Details", details],
  ];
  const html = `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || "Dreamland Pictures <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New enquiry — ${services.join(", ")} — ${name}`,
      html,
    }),
  });

  if (!res.ok) return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
