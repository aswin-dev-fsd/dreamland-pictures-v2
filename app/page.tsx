import Link from "next/link";
import { Page } from "@/components/Shell";
import { Faq, Media } from "@/components/Bits";
import { Scribble } from "@/components/Scribble";
import { Testimonials } from "@/components/Testimonials";
import { ArchiveGrid } from "@/components/ArchiveGrid";
import { EnquiryForm } from "@/components/EnquiryForm";
import { display, mailHref, telHref, whatsappHref } from "@/lib/site";
import "./home.css";

const brands = ["Althiya", "Asthivaar", "Deepnap", "Gold Potatosart", "Kovai Bio Organics", "Suvi Thoorigai", "Amaravathy Coir", "Arulmigu Mariamman Sweets"];

export default function Home() {
  return (
    <Page theme="home">
      {/* HERO */}
      <section className="home-hero">
        <div aria-hidden="true" className="home-glow" />
        <div className="home-hero-copy">
          <span className="badge"><i className="dot" />An Integrated Creative Growth Company</span>
          <h1 className="h1" style={{ marginTop: 26 }}>
            We Imagine. We Create.
            <br />
            We <Scribble>Accelerate.</Scribble>
          </h1>
          <p className="lead" style={{ margin: "26px auto 0", maxWidth: 560 }}>
            We turn ideas into identities, experiences, systems and stories that move businesses forward.
          </p>
          <div className="home-ctas">
            <Link href="/contact" className="btn btn-primary">Start a project →</Link>
            <a href="#work" className="btn btn-ghost">Explore our work</a>
          </div>
        </div>

        <div className="stage">
          <div className="stage-bezel">
            <Media label="Showreel 2026 — drop video still" ratio="16 / 9" className="stage-screen" />
          </div>
          <div aria-hidden="true" className="stage-play">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </div>

          <div className="widget w-form keep-m" style={{ left: -96, top: 36 }}>
            <div className="mono" style={{ color: "var(--form-deep)" }}>FORM · NEW IDENTITY</div>
            <div className="display" style={{ fontSize: 18, margin: "6px 0 10px" }}>Brand palette v3</div>
            <div className="swatches"><i style={{ background: "#C8F03C" }} /><i style={{ background: "#FFC83D" }} /><i style={{ background: "#7B3CFF" }} /><i style={{ background: "#141414" }} /></div>
          </div>
          <div className="widget w-build" style={{ left: -130, top: 230, animationDelay: "-2s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#8B97AD" }}><span>BUILD · Store sessions</span><span style={{ color: "#4FE3F0" }}>Live</span></div>
            <div className="bars">{[30, 45, 38, 60, 78, 100].map((h, k) => <i key={k} style={{ height: `${h}%`, background: ["#1E3A6B", "#1E3A6B", "#25509A", "#2D66C7", "#3B82FF", "#4FE3F0"][k] }} />)}</div>
          </div>
          <div className="widget w-progress keep-m" style={{ right: -110, top: 24, animationDelay: "-1s" }}>
            <div className="muted" style={{ fontSize: 12 }}>Project launch</div>
            <div className="display" style={{ fontSize: 26, margin: "2px 0 10px" }}>86%</div>
            <div className="bar-track"><div style={{ width: "86%" }} /></div>
          </div>
          <div className="widget w-reach keep-m" style={{ right: -74, top: 170, animationDelay: "-3s" }}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16301F" strokeWidth="2.4" strokeLinecap="round"><path d="M5 17L17 5M8 5h9v9" /></svg>
            <div className="display" style={{ fontSize: 19, marginTop: 4 }}>REACH</div>
            <div style={{ fontSize: 11 }}>Take it further</div>
          </div>
          <div className="widget tag" style={{ right: -40, bottom: 60, ["--r" as string]: "5deg", background: "#FF5A2E", color: "#fff", animationDelay: "-4s" }}><i className="rec-dot" />REC · Brand film</div>
          <div className="widget tag" style={{ left: -30, bottom: 40, ["--r" as string]: "-6deg", background: "#7B3CFF", color: "#fff", animationDelay: "-1.5s" }}>Packaging</div>
          <div className="widget tag" style={{ left: "42%", bottom: -26, ["--r" as string]: "3deg", background: "#4FE3F0", color: "#06121C", animationDelay: "-2.5s" }}>3D Visualizer</div>
        </div>

        <div className="wrap" style={{ marginTop: 90 }}>
          <div className="muted" style={{ fontSize: 13 }}>Brands we&rsquo;ve built with</div>
          <div className="marquee" style={{ marginTop: 22 }}>
            <div className="marquee-track brand-row">
              {[...brands, ...brands].map((b, k) => <span key={k} aria-hidden={k >= brands.length || undefined}>{b}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT + STATS */}
      <section className="wrap center reveal" style={{ paddingTop: 120, paddingBottom: 40 }}>
        <h2 className="h2">Ideas are everywhere.<br /><span className="hi">We make them matter.</span></h2>
        <p className="lead" style={{ margin: "22px auto 0", maxWidth: 640 }}>
          We combine imagination and execution across branding, digital experiences, business technology, marketing and visual production — because creativity is about what it makes possible.
        </p>
        <div className="stats g12">
          {[["[00+]", "Brands shaped"], ["[00+]", "Websites & platforms"], ["[00+]", "Films produced"], ["4", "Creative divisions"]].map(([n, l], k) => (
            <div key={l} className="span-3 stat">
              <div className={`display stat-n${k === 3 ? " hi" : ""}`}>{n}</div>
              <div className="muted" style={{ fontSize: 14 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOUR WORLDS */}
      <section id="four-worlds" className="wrap section">
        <div className="center">
          <span className="badge">Our Four Worlds</span>
          <h2 className="h2" style={{ marginTop: 18 }}>One studio. <span className="hi">Four ways to grow.</span></h2>
        </div>
        <div className="g12 worlds">
          <Link href="/capabilities/form" className="tile world world-form span-7 reveal">
            <div className="mono">01 · BRANDING &amp; DESIGN</div>
            <div className="world-name display">FORM</div>
            <div className="world-promise display" style={{ color: "var(--form-deep)" }}>Shape the Idea.</div>
            <p className="world-desc">Distinctive visual languages built through strategy, design and creative thinking.</p>
            <div className="world-pills">{["Brand identity", "Packaging", "UI/UX", "Creative direction"].map((p) => <span key={p} className="pill">{p}</span>)}</div>
            <div aria-hidden="true" className="form-art">
              <div className="fa-sun" /><div className="fa-sq" /><div className="fa-q" /><div className="fa-f display">F</div>
            </div>
            <span className="world-go">Explore →</span>
          </Link>

          <Link href="/capabilities/build" className="tile world world-build span-5 reveal">
            <div className="mono">02 · DIGITAL &amp; TECHNOLOGY</div>
            <div className="world-name display">BUILD</div>
            <div className="world-promise display" style={{ color: "#5B9BFF" }}>Make it Real.</div>
            <div aria-hidden="true" className="build-art">
              <div className="dots"><i /><i /><i /></div>
              <div className="cells"><i /><i /><i className="on" /></div>
              <svg width="100%" height="56" viewBox="0 0 300 56" preserveAspectRatio="none"><path d="M0 48 L50 40 L100 44 L150 26 L200 30 L250 12 L300 6" fill="none" stroke="#4FE3F0" strokeWidth="2" /></svg>
            </div>
            <div className="world-pills">{["Websites", "E-commerce", "Custom software"].map((p) => <span key={p} className="pill">{p}</span>)}</div>
            <span className="world-go">Explore →</span>
          </Link>

          <Link href="/capabilities/reach" className="tile world world-reach span-5 reveal">
            <div className="mono">03 · STRATEGY &amp; MARKETING</div>
            <div className="world-name display">REACH</div>
            <div className="world-promise display"><span className="marker" style={{ background: "#C8F03C", color: "#16301F" }}>Take it Further.</span></div>
            <svg aria-hidden="true" width="100%" height="110" viewBox="0 0 300 120" preserveAspectRatio="none" style={{ marginTop: 22 }}><path d="M0 110 C60 100 90 90 130 70 S210 40 300 8" fill="none" stroke="#16301F" strokeWidth="3" /><circle cx="292" cy="10" r="7" fill="#C8F03C" stroke="#16301F" strokeWidth="2" /></svg>
            <div className="world-pills">{["Social media", "Performance ads", "SEO"].map((p) => <span key={p} className="pill">{p}</span>)}</div>
            <span className="world-go">Explore →</span>
          </Link>

          <Link href="/capabilities/production" className="tile world world-prod span-7 reveal">
            <div className="mono">04 · FILMS &amp; VISUAL STORYTELLING</div>
            <div className="world-name display">PRODUCTION</div>
            <div className="world-promise display" style={{ color: "#FF5A2E" }}>Bring it to Life.</div>
            <div aria-hidden="true" className="prod-art">
              <i className="c1" /><i className="c2" />
              <span className="mono">● 00:00:12:04</span>
            </div>
            <div className="world-pills">{["Brand films", "Factory films", "Product photography"].map((p) => <span key={p} className="pill">{p}</span>)}</div>
            <span className="world-go">Explore →</span>
          </Link>
        </div>
      </section>

      {/* ARCHIVE — fits one viewport */}
      <section id="work" className="archive wrap">
        <div className="archive-head stack-m">
          <h2 className="h2">An archive of ideas, <span className="hi">made real.</span></h2>
          <Link href="/collection" className="archive-all">View all work →</Link>
        </div>
        <ArchiveGrid />
      </section>

      {/* PROCESS */}
      <section className="wrap reveal" style={{ paddingTop: 60, paddingBottom: 110 }}>
        <h2 className="h2 center">A creative journey<br /><span className="hi">from idea to impact.</span></h2>
        <div className="g12" style={{ marginTop: 56 }}>
          {[["01", "Think", "Discover the right idea."], ["02", "Create", "Design with purpose."], ["03", "Produce", "Bring it to life."], ["04", "Grow", "Take it further."]].map(([n, t, d]) => (
            <div key={n} className={`span-3 card step${n === "04" ? " step-on" : ""}`}>
              <div className="mono step-n">{n}</div>
              <div className="display" style={{ fontSize: 28, margin: "16px 0 6px" }}>{t}</div>
              <div className="step-d">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS + FAQ */}
      <section className="wrap g12 reveal" style={{ paddingBottom: 110, gap: 40 }}>
        <div className="span-5">
          <h2 className="display" style={{ fontSize: 40 }}>What clients say</h2>
          <div style={{ marginTop: 26 }}><Testimonials /></div>
        </div>
        <div className="span-7">
          <h2 className="display" style={{ fontSize: 40 }}>Questions, answered</h2>
          <div style={{ marginTop: 20 }}>
            <Faq items={[
              "Can you handle branding, website and film together?",
              "How long does a typical project take?",
              "Do you work with startups and small businesses?",
              "How is pricing worked out?",
              "Do you work with clients outside our city?",
              "What do you need from us to start?",
            ]} />
          </div>
        </div>
      </section>

      {/* ENQUIRY BLOCK */}
      <section className="wrap" style={{ paddingBottom: 100 }}>
        <div className="enquiry-block stack-m">
          <div className="eb-copy">
            <h2 className="display eb-title">Have something<br />in mind?</h2>
            <p style={{ fontSize: 18, maxWidth: 380, margin: "18px 0 0" }}>New business, fresh idea or a challenge to solve — tell us about it.</p>
            <div className="eb-actions">
              <a href={whatsappHref()} className="btn btn-dark">WhatsApp us</a>
              <a href={telHref} className="btn eb-soft">Call {display.phone}</a>
              <a href={mailHref} className="btn eb-soft">{display.email}</a>
            </div>
          </div>
          <div className="eb-form">
            <EnquiryForm variant="compact" service="general" />
          </div>
        </div>
      </section>
    </Page>
  );
}
