import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Shell";
import { EnquiryBanner, Media } from "@/components/Bits";
import { FilmTabs } from "@/components/FilmTabs";
import "./production.css";

export const metadata: Metadata = {
  title: "PRODUCTION — Films & Visual Storytelling",
  description: "We transform ideas, products, people and processes into compelling visual stories through filmmaking, photography and creative production.",
};

/**
 * Hero video. The hero is built for video: drop files in /public/media/production/
 * and set these paths. Until then a placeholder still is shown.
 */
const HERO_VIDEO: { src?: string; poster?: string } = {
  // src: "/media/production/showreel.mp4",
  // poster: "/media/production/showreel-poster.jpg",
};

export default function ProductionPage() {
  return (
    <Page theme="production" active="services" cta="Book a shoot" ctaHref="/contact?service=production">
      {/* HERO — full-bleed video behind the viewfinder */}
      <section className="prod-hero">
        {HERO_VIDEO.src ? (
          <video className="prod-video" src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        ) : (
          <div className="prod-video prod-video-ph mono" role="img" aria-label="Showreel (placeholder)">Showreel — hero video goes here</div>
        )}
        <div aria-hidden="true" className="prod-shade" />
        <div aria-hidden="true" className="letterbox top" />
        <div aria-hidden="true" className="letterbox bottom" />

        <div aria-hidden="true" className="viewfinder">
          <i className="vf tl" /><i className="vf tr" /><i className="vf bl" /><i className="vf br" />
          <span className="mono vf-meta hide-m">REEL 04 · SC.01 / TK.01 · 24 FPS · 2.39:1</span>
          <span className="mono vf-rec"><span className="blink" style={{ color: "var(--rec)" }}>●</span> REC 00:00:12:04</span>
        </div>

        <div className="prod-copy">
          <span className="badge" style={{ background: "rgba(20,16,13,.6)" }}><i className="dot" />04 · PRODUCTION — Films &amp; Visual Storytelling</span>
          <h1 className="h1" style={{ marginTop: 24, fontSize: "clamp(42px, 5.8vw, 88px)", maxWidth: 1060, marginInline: "auto" }}>
            Some stories deserve more than words. <span className="hi">They deserve a frame.</span>
          </h1>
          <p className="lead" style={{ margin: "22px auto 0", maxWidth: 620 }}>
            We transform ideas, products, people and processes into compelling visual stories through filmmaking, photography and creative production.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30, flexWrap: "wrap" }}>
            <a href="#categories" className="btn btn-ghost" style={{ background: "rgba(246,239,230,.12)" }}>▶ Play showreel</a>
            <Link href="/contact?service=production" className="btn btn-primary">Book a shoot →</Link>
          </div>
        </div>

        <div className="widget pw-slate" style={{ left: 60, top: 150 }} aria-hidden="true">
          <div className="pw-stripes" />
          <div className="mono" style={{ marginTop: 10 }}>SCENE 01 · TAKE 03</div>
          <div className="display" style={{ fontSize: 17 }}>Brand film</div>
        </div>
        <div className="widget pw-bubble" style={{ right: 70, top: 140, animationDelay: "-2s" }} aria-hidden="true">
          <div className="display" style={{ fontSize: 26 }}>[00]+</div><div style={{ fontSize: 12 }}>films</div>
        </div>
        <div className="widget pw-tag" style={{ left: 120, bottom: 200, ["--r" as string]: "-5deg", animationDelay: "-1s" }} aria-hidden="true">4K · 24fps</div>
        <div className="widget pw-edit" style={{ right: 110, bottom: 190, animationDelay: "-3s" }} aria-hidden="true">
          <div style={{ fontSize: 12, color: "var(--ink-3)" }}>Now editing</div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>Factory film · Amaravathy Coir</div>
          <div className="pw-wave">{[40, 80, 55, 100, 65, 30, 75, 50, 90, 45].map((h, k) => <i key={k} style={{ height: `${h}%` }} />)}</div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="wrap" style={{ paddingTop: 110, paddingBottom: 90, scrollMarginTop: 80 }}>
        <h2 className="h2" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>Every frame has a purpose. <span className="hi">Every story has a perspective.</span></h2>
        <FilmTabs />
      </section>

      {/* PRODUCTIONS */}
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <h2 className="h2" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>Selected productions</h2>
        <div className="g12" style={{ marginTop: 32 }}>
          {[["Amaravathy Coir", "The people, materials and processes behind coir."], ["Arulmigu Mariamman Sweets", "Traditional sweets — identity, craft and experience."]].map(([t, d]) => (
            <div key={t} className="span-6">
              <Media label={`${t} — poster`} ratio="16 / 9" style={{ background: "#1f1915" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, gap: 12 }}>
                <div><div className="display" style={{ fontSize: 24 }}>{t}</div><div style={{ color: "var(--ink-3)", fontSize: 14 }}>{d}</div></div>
                <span className="pill" style={{ height: "fit-content", whiteSpace: "nowrap", fontSize: 12 }}>Film coming soon</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <EnquiryBanner service="production" cta="Book a shoot →" title="Have a story worth telling? Let's put it on screen." />
    </Page>
  );
}
