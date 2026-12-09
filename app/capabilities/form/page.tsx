import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Shell";
import { EnquiryBanner, Media } from "@/components/Bits";
import { PinnedRise } from "@/components/PinnedRise";
import { BrandPlayground } from "@/components/BrandPlayground";
import "./form.css";

export const metadata: Metadata = {
  title: "FORM — Branding & Design",
  description: "We build brand identities that go beyond appearances, through strategy, visual thinking and purposeful design.",
};

const subServices = ["Brand Strategy", "Brand Identity", "Packaging Design", "UI/UX Design", "Graphic & Communication", "Creative Direction"];

const rising = [
  { label: "Althiya — brand board", cls: "rise-board", tint: "#EEF7D2" },
  { label: "Asthivaar — logo", cls: "rise-logo", tint: "#EDE5FF" },
  { label: "Deepnap Mattress — packaging", cls: "rise-pack", tint: "#FFF0CC" },
];

export default function FormPage() {
  return (
    <Page theme="form" active="services" strip={0}>
      {/* HERO */}
      <section className="wrap g12 form-hero">
        <div className="span-8">
          <span className="badge"><i className="dot" />01 · FORM — Branding &amp; Design</span>
          <h1 className="h1" style={{ marginTop: 24, fontSize: "clamp(44px, 6.2vw, 92px)" }}>
            Every brand has a story. We give it a <span className="marker" style={{ transform: "rotate(-3deg)" }}>form.</span>
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 560 }}>
            We build brand identities that go beyond appearances. Through strategy, visual thinking and purposeful design, we create identities that communicate what a brand stands for.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <Link href="/contact?service=form" className="btn btn-primary">Build your brand →</Link>
            <a href="#gallery" className="btn btn-ghost">See branding work</a>
          </div>
        </div>
        <div className="span-4 hide-m" style={{ alignSelf: "end" }}>
          <div className="mono muted" style={{ marginBottom: 8 }}>WHAT WE DO</div>
          <div className="hairline-list" style={{ fontSize: 16 }}>
            {subServices.map((s, i) => (
              <a key={s} href="#services">{s}<span className="mono">0{i + 1}</span></a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION TWO — locks while the 3 images rise */}
      <PinnedRise count={rising.length} label="Brand work">
        <div className="rise-stage">
          {rising.map((r, i) => (
            <div key={r.label} className={`rise ${r.cls}`} style={{ ["--i" as string]: i }}>
              <Media label={r.label} style={{ width: "100%", height: "100%", background: r.tint, color: "#5c5c66" }} />
            </div>
          ))}

          <div className="widget fw-palette" aria-hidden="true">
            <div className="muted" style={{ fontSize: 12 }}>Palette</div>
            <div className="fw-sw"><i style={{ background: "#C8F03C" }} /><i style={{ background: "#FFC83D" }} /><i style={{ background: "#7B3CFF" }} /><i style={{ background: "#141414" }} /></div>
          </div>
          <div className="widget fw-type" aria-hidden="true" style={{ animationDelay: "-2s" }}>
            <div className="display" style={{ fontSize: 48, lineHeight: 1 }}>Aa</div>
            <div style={{ fontSize: 12, color: "#B9B9C2", marginTop: 6 }}>Fraunces · Display</div>
          </div>
          <div className="widget fw-logo" aria-hidden="true" style={{ animationDelay: "-1s" }}>
            <div className="display" style={{ fontSize: 22 }}>Logo v3</div>
            <div style={{ fontSize: 13 }}>Approved ✓</div>
          </div>
          <div className="widget fw-tag fw-bold" aria-hidden="true" style={{ ["--r" as string]: "6deg", animationDelay: "-3s" }}>Bold</div>
          <div className="widget fw-tag fw-mem" aria-hidden="true" style={{ ["--r" as string]: "-5deg", animationDelay: "-4s" }}>Memorable</div>
        </div>
      </PinnedRise>

      <div className="wrap form-logos">
        {["Althiya", "Asthivaar", "Deepnap", "Gold Potatosart", "Kovai Bio Organics"].map((b) => <span key={b}>{b}</span>)}
      </div>

      {/* PLAYGROUND */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="center">
            <span className="badge" style={{ background: "#F2FBD3", color: "#3F5A0A", fontWeight: 600 }}>Try it</span>
            <h2 className="h2" style={{ marginTop: 16 }}>See your name <span className="marker">as a brand.</span></h2>
          </div>
          <BrandPlayground />
        </div>
      </section>

      {/* SERVICES — fits one viewport */}
      <section id="services" className="wrap form-services">
        <h2 className="h2" style={{ maxWidth: 900 }}>A brand is more than what people see. <span className="hi">It&rsquo;s what they remember.</span></h2>
        <div className="g12 svc-grid">
          <div className="span-4 svc" style={{ background: "#F2FBD3" }}><div className="mono">01</div><div className="display svc-t">Brand Strategy</div><p>Finding the purpose, positioning and personality that give a brand its direction.</p></div>
          <div className="span-4 svc" style={{ background: "#FFF3D1" }}><div className="mono">02</div><div className="display svc-t">Brand Identity</div><p>Distinctive visual identities through logos, typography, colour systems and brand elements.</p>
            <div className="svc-pills">{["Logo system", "Typography", "Colour palette", "Guidelines"].map((p) => <span key={p}>{p}</span>)}</div></div>
          <div className="span-4 svc" style={{ background: "#EFE7FF" }}><div className="mono">03</div><div className="display svc-t">Packaging Design</div><p>Turning products into visual experiences through thoughtful packaging.</p></div>
          <div className="span-4 svc card"><div className="mono">04</div><div className="display svc-t">UI/UX Design</div><p>Digital experiences that balance function, clarity and character.</p></div>
          <div className="span-4 svc card"><div className="mono">05</div><div className="display svc-t">Graphic &amp; Communication</div><p>Meaningful visual communication across print and digital.</p></div>
          <div className="span-4 svc svc-dark">
            <div className="mono" style={{ color: "#FFC83D" }}>06</div><div className="display svc-t">Creative Direction</div><p>Every visual element under one consistent creative vision.</p>
            <Link href="/contact?service=form&msg=Creative%20direction" className="btn btn-sm svc-cta">Ask about a project →</Link>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="wrap" style={{ paddingTop: 60, paddingBottom: 100 }}>
        <h2 className="h2">Brands we&rsquo;ve shaped.</h2>
        <div className="g12" style={{ marginTop: 40 }}>
          <Media label="Althiya — brand board" ratio="4 / 5" className="span-5" style={{ background: "#EEF7D2" }} />
          <div className="span-7" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
            <Media label="Deepnap Mattress — packaging" ratio="16 / 8" style={{ gridColumn: "span 2", background: "#FFF0CC" }} />
            <Media label="Asthivaar — logo" ratio="1 / 1" style={{ background: "#EDE5FF" }} />
            <Media label="Kovai Bio Organics — packs" ratio="1 / 1" style={{ background: "#E9EFE2" }} />
          </div>
        </div>
        <div className="g12 meta-grid">
          {[["Project", "Althiya"], ["Category", "Brand Identity"], ["Industry", "[Industry]"], ["Year", "[Year]"]].map(([k, v]) => (
            <div key={k} className="span-3"><div className="muted">{k}</div><div style={{ fontWeight: 600 }}>{v}</div></div>
          ))}
        </div>
      </section>

      {/* QUICK START */}
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <h2 className="display" style={{ fontSize: 38 }}>Not sure what you need?</h2>
        <div className="g12" style={{ marginTop: 28 }}>
          {[["I'm starting a new brand", "Starting a new brand"], ["My brand needs a refresh", "Refreshing my brand"], ["I need packaging", "Packaging for a product"]].map(([t, m]) => (
            <Link key={t} href={`/contact?service=form&msg=${encodeURIComponent(m)}`} className="span-4 card quick">
              {t}<span className="hi" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <EnquiryBanner service="form" cta="Build your brand →" title="Your brand has a story waiting to take shape." />
    </Page>
  );
}
