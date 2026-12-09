import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Shell";
import { EnquiryBanner, Media } from "@/components/Bits";
import { Calculator, Visualizer } from "@/components/LabDemos";
import "./build.css";

export const metadata: Metadata = {
  title: "BUILD — Digital & Technology",
  description: "We design and develop digital platforms, intelligent systems and interactive tools that connect businesses with possibilities.",
};

const steps = [
  ["01", "Understand", "Discover the business requirement."],
  ["02", "Architect", "Define the solution and structure."],
  ["03", "Design", "Create the experience."],
  ["04", "Develop", "Bring the solution to life."],
  ["05", "Evolve", "Improve and scale as needs grow."],
];

export default function BuildPage() {
  return (
    <Page theme="build" active="services" strip={1}>
      <div className="build-grid-bg">
        {/* HERO */}
        <section className="build-hero">
          <div aria-hidden="true" className="build-glow" />
          <div aria-hidden="true" className="mono build-coords hide-m">X 0642 / Y 0118</div>
          <div className="build-hero-copy">
            <span className="badge mono" style={{ fontSize: 12 }}><i className="dot" style={{ background: "var(--live)" }} />02 / BUILD — DIGITAL &amp; TECHNOLOGY</span>
            <h1 className="h1" style={{ marginTop: 26, fontSize: "clamp(42px, 5.8vw, 88px)" }}>
              Beyond websites. We build digital experiences that <span className="build-hi">move business forward</span><span className="blink" style={{ color: "var(--cyan)" }} aria-hidden="true">_</span>
            </h1>
            <p className="lead" style={{ margin: "24px auto 0" }}>
              We design and develop digital platforms, intelligent systems and interactive tools that connect businesses with possibilities.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
              <Link href="/contact?service=build" className="btn btn-primary">Start a digital project →</Link>
              <a href="#lab" className="btn btn-ghost">Explore the Lab</a>
            </div>
          </div>

          <div className="build-stage">
            <div className="dash">
              <div className="dash-inner">
                <div className="dash-bar"><i /><i /><i /><span className="mono">dashboard.yourstore.in</span></div>
                <div className="dash-body">
                  <div className="dash-side"><i className="on" /><i /><i /><i /><i /></div>
                  <div className="dash-main">
                    {[["Orders", "[000]"], ["Vendors", "[00]"], ["Visitors", "[0.0k]"]].map(([k, v]) => (
                      <div key={k} className="dash-kpi"><div className="muted" style={{ fontSize: 11 }}>{k}</div><div className="display" style={{ fontSize: 24 }}>{v}</div></div>
                    ))}
                    <div className="dash-kpi dash-chart">
                      <svg width="100%" height="120" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 L80 90 L160 95 L240 70 L320 74 L400 48 L480 40 L600 12" fill="none" stroke="#4FE3F0" strokeWidth="2.5" /><path d="M0 100 L80 90 L160 95 L240 70 L320 74 L400 48 L480 40 L600 12 L600 120 L0 120Z" fill="rgba(79,227,240,.08)" /></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="widget bw-glass keep-m" style={{ left: -110, top: 60 }} aria-hidden="true">
              <div className="muted" style={{ fontSize: 12 }}>Orders this week</div>
              <div className="bw-bars">{[35, 50, 42, 70, 85, 100].map((h, k) => <i key={k} style={{ height: `${h}%`, background: ["#1E3A6B", "#25509A", "#25509A", "#2D66C7", "#3B82FF", "#4FE3F0"][k] }} />)}</div>
            </div>
            <div className="widget bw-bubble keep-m" style={{ right: -90, top: 30, animationDelay: "-2s" }} aria-hidden="true">
              <div className="display" style={{ fontSize: 26 }}>+[00]%</div><div style={{ fontSize: 12 }}>conversions</div>
            </div>
            <div className="widget bw-glass" style={{ right: -120, top: 190, width: 220, animationDelay: "-1s" }} aria-hidden="true">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}><span className="muted">Deploying…</span><span style={{ color: "var(--live)" }}>● 92%</span></div>
              <div className="bw-track"><div /></div>
            </div>
            <div className="widget bw-vendor" style={{ left: -70, bottom: 40, animationDelay: "-3s" }} aria-hidden="true">
              <span className="bw-plus">+</span>
              <div><div style={{ fontSize: 13, fontWeight: 600 }}>New vendor added</div><div style={{ fontSize: 12, color: "#4A5568" }}>Marketplace · just now</div></div>
            </div>
            <div className="widget bw-tag" style={{ right: -30, bottom: -14, ["--r" as string]: "5deg", animationDelay: "-4s" }} aria-hidden="true">3D Visualizer</div>
            <div className="widget bw-term mono" style={{ left: "40%", bottom: -22, ["--r" as string]: "-3deg", animationDelay: "-1.5s" }} aria-hidden="true">$ npm run build ✓</div>
          </div>
        </section>

        {/* TRANSFORMATIONS */}
        <section className="wrap" style={{ paddingTop: 110, paddingBottom: 60 }}>
          <h2 className="h2 reveal" style={{ maxWidth: 860, fontSize: "clamp(32px, 4vw, 56px)" }}>Technology should do more than exist. <span className="hi">It should make things possible.</span></h2>
          <div className="transforms">
            {[["A website", "a sales channel"], ["A platform", "a network of businesses"], ["An interactive tool", "a customer"]].map(([a, b]) => (
              <div key={a} className="transform reveal">
                <span className="muted">{a}</span><span aria-hidden="true" className="transform-line" /><span className="sr-only">becomes</span><span>{b}</span>
              </div>
            ))}
          </div>
        </section>

        {/* LAB */}
        <section id="lab" className="wrap" style={{ paddingTop: 60, paddingBottom: 100, scrollMarginTop: 90 }}>
          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <h2 className="h2">The Lab</h2>
            <span className="mono muted">CONCEPT DEMOS — TRY THEM</span>
          </div>
          <div className="g12" style={{ marginTop: 36 }}>
            <div className="span-8 lab card"><Visualizer /></div>
            <div className="span-4 lab card" style={{ display: "flex", flexDirection: "column" }}><Calculator /></div>
            <div className="span-7 lab card">
              <div className="display lab-title">Suvi Thoorigai</div>
              <div className="muted" style={{ fontSize: 14 }}>A digital marketplace bringing products, vendors and customers together.</div>
              <Media label="Interface gallery 01 / 06" ratio="16 / 8" style={{ marginTop: 16, borderRadius: 18 }} />
              <div className="lab-pills">{["Homepage", "Categories", "Discovery", "Vendor ecosystem"].map((p) => <span key={p} className="pill">{p}</span>)}</div>
            </div>
            <div className="span-5 lab card" style={{ display: "flex", flexDirection: "column" }}>
              <div className="display lab-title">Multi-Vendor Marketplace</div>
              <div className="muted" style={{ fontSize: 14 }}>One platform. Multiple sellers. Connected experiences.</div>
              <div aria-hidden="true" className="mv">
                <div className="mv-col">{[0, 1, 2].map((k) => <i key={k} className="mv-v" />)}</div>
                <div className="mv-line" />
                <div className="mv-hub" />
                <div className="mv-col">{[0, 1, 2].map((k) => <i key={k} className="mv-c" />)}</div>
              </div>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--ink-3)" }}><span>VENDORS</span><span>PLATFORM</span><span>CUSTOMERS</span></div>
            </div>
          </div>
        </section>

        {/* PROCESS — all cards default; blue on hover */}
        <section className="wrap" style={{ paddingTop: 20, paddingBottom: 100 }}>
          <h2 className="h2" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>We think beyond the interface.</h2>
          <div className="steps">
            {steps.map(([n, t, d]) => (
              <div key={n} className="bstep">
                <div className="mono bstep-n">{n}</div>
                <div className="display bstep-t">{t}</div>
                <div className="bstep-d">{d}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing panel — two lines, like FORM */}
        <EnquiryBanner
          service="build"
          cta="Start a digital project →"
          title={<>Have a business challenge?<br />Let&rsquo;s build the solution.</>}
        />
      </div>
    </Page>
  );
}
