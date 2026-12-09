import type { Metadata } from "next";
import { Page } from "@/components/Shell";
import { EnquiryBanner, Media } from "@/components/Bits";
import { FourSquares } from "@/components/FourSquares";
import "./about.css";

export const metadata: Metadata = {
  title: "About",
  description: "An integrated creative growth company bringing together design, technology, strategy and visual storytelling.",
};

// Text from the v1 prototype.
const beliefs = [
  ["Creativity needs purpose.", "Beautiful work should also have meaning.", "var(--form)"],
  ["Technology needs direction.", "The best solutions begin with understanding real problems.", "var(--build)"],
  ["Growth needs consistency.", "Meaningful progress comes from clear thinking and purposeful action.", "#16301F"],
  ["Stories deserve perspective.", "How something is communicated matters as much as what is communicated.", "var(--production)"],
];

const team = [
  ["form", "FORM"], ["build", "BUILD"], ["production", "PRODUCTION"],
  ["reach", "REACH"], ["form", "FORM"], ["build", "BUILD"],
] as const;
const pill: Record<string, { bg: string; ink: string }> = {
  form: { bg: "#C8F03C", ink: "#141414" },
  build: { bg: "#3B82FF", ink: "#fff" },
  reach: { bg: "#16301F", ink: "#C8F03C" },
  production: { bg: "#FF5A2E", ink: "#fff" },
};

export default function About() {
  return (
    <Page theme="home" active="about">
      {/* HERO */}
      <section className="about-hero">
        <div aria-hidden="true" className="about-glow" />
        <div className="wrap center" style={{ position: "relative" }}>
          <span className="badge"><i className="dot" />About Dreamland</span>
          <h1 className="h1" style={{ marginTop: 24, maxWidth: 1040, marginInline: "auto" }}>
            We are Dreamland Pictures. <span className="hi">A world built around ideas.</span>
          </h1>
          <p className="lead" style={{ margin: "24px auto 0" }}>
            An integrated creative growth company bringing together design, technology, strategy and visual storytelling.
          </p>
        </div>

        <div className="about-stage">
          <div className="about-frame">
            <Media label="The studio — team photo" ratio="16 / 9" style={{ borderRadius: 24, background: "#e7e3da" }} />
          </div>
          <div className="widget aw aw-form keep-m" style={{ left: -90, top: 40 }}>
            <span className="mono">FORM</span><span className="display">A brand needs an identity.</span>
          </div>
          <div className="widget aw aw-build" style={{ right: -100, top: 70, animationDelay: "-2s" }}>
            <span className="mono">BUILD</span><span className="display">An idea needs a platform.</span>
          </div>
          <div className="widget aw aw-reach keep-m" style={{ left: -70, bottom: 50, animationDelay: "-3s" }}>
            <span className="mono">REACH</span><span className="display">A business needs direction.</span>
          </div>
          <div className="widget aw aw-prod keep-m" style={{ right: -70, bottom: 30, animationDelay: "-1s" }}>
            <span className="mono">PRODUCTION</span><span className="display">A story needs a voice.</span>
          </div>
        </div>
      </section>

      {/* FOUR SQUARES */}
      <FourSquares />

      {/* BELIEFS */}
      <section className="wrap section reveal">
        <h2 className="h2">What we <span className="hi">believe.</span></h2>
        <div className="g12" style={{ marginTop: 40 }}>
          {beliefs.map(([t, d, c], i) => (
            <div key={t} className="span-6 card belief">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <i className="belief-dot" style={{ background: c }} aria-hidden="true" />
                <span className="mono muted">0{i + 1}</span>
              </div>
              <div className="display belief-t">{t}</div>
              <p className="muted" style={{ margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="wrap" style={{ paddingBottom: 100 }}>
        <div className="g12" style={{ alignItems: "end" }}>
          <h2 className="h2 span-7">Curious minds. Different perspectives. <span className="hi">One shared vision.</span></h2>
          <p className="lead span-5" style={{ margin: 0 }}>
            We are a team of creative thinkers, designers, developers, strategists and storytellers who enjoy exploring possibilities and bringing ideas to life.
          </p>
        </div>
        <div className="g12 team" style={{ marginTop: 40 }}>
          {team.map(([d, name], i) => (
            <div key={i} className="span-4 person">
              <div className="person-photo">
                <Media label="[Portrait]" ratio="4 / 5" style={{ background: "#e7e3da" }} />
                <div className="person-candid" aria-hidden="true">
                  <Media label="[Candid photo]" ratio="4 / 5" style={{ background: "#d8d2c4" }} />
                  <p className="person-fact">[A one-line fun fact.]</p>
                </div>
              </div>
              <div className="person-meta">
                <div>
                  <div className="display" style={{ fontSize: 22 }}>[Name]</div>
                  <div className="muted" style={{ fontSize: 14 }}>[Role]</div>
                </div>
                <span className="archive-tag" style={{ background: pill[d].bg, color: pill[d].ink }}>{name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STUDIO */}
      <section className="wrap" style={{ paddingBottom: 100 }}>
        <h2 className="h2">Inside the <span className="hi">studio.</span></h2>
        <div className="studio">
          <Media label="Workspace" className="st-a" style={{ background: "#e7e3da" }} />
          <Media label="Shoot day" className="st-b" style={{ background: "#ddd6c9" }} />
          <Media label="Whiteboard" className="st-c" style={{ background: "#e2ddd2" }} />
          <Media label="Team" className="st-d" style={{ background: "#d8d2c4" }} />
          <Media label="Detail" className="st-e" style={{ background: "#e7e3da" }} />
        </div>
        <div className="g12 about-stats">
          {[["[00+]", "Projects delivered"], ["[00+]", "Clients"], ["[00]", "People in the team"], ["4", "Creative divisions"]].map(([n, l], k) => (
            <div key={l} className="span-3 about-stat">
              <div className={`display about-stat-n${k === 3 ? " hi" : ""}`}>{n}</div>
              <div className="muted" style={{ fontSize: 14 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <EnquiryBanner service="general" cta="Start a project →" title={<>We are always looking for<br />the next interesting idea.</>} />
    </Page>
  );
}
