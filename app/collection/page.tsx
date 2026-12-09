import type { Metadata } from "next";
import { Page } from "@/components/Shell";
import { EnquiryBanner } from "@/components/Bits";
import { WorkIndex } from "@/components/WorkIndex";
import { projects } from "@/content/projects";
import "./work.css";

export const metadata: Metadata = {
  title: "Work",
  description: "An archive of ideas, made real — branding, digital platforms, interactive tools and films by Dreamland Pictures.",
};

export default function Work() {
  return (
    <Page theme="home" active="work">
      <section className="wrap center work-hero">
        <div aria-hidden="true" className="work-glow" />
        <span className="badge"><i className="dot" />Our work</span>
        <h1 className="h1" style={{ marginTop: 22 }}>An archive of ideas, <span className="hi">made real.</span></h1>
        <p className="mono muted" style={{ marginTop: 18 }}>{projects.length} PROJECTS · 4 DIVISIONS</p>
      </section>

      <section className="wrap" style={{ paddingBottom: 90 }}>
        <WorkIndex />

        <div className="g12 making">
          {[
            ["Intelligent business systems", "Custom software, ERP, workflow automation and dashboards. Case studies are being prepared.", "build"],
            ["Strategy & marketing stories", "Brand strategy, social, performance and SEO work from REACH. Stories are being written up.", "reach"],
          ].map(([t, d, s]) => (
            <div key={t} className="span-6 making-card">
              <span className="pill" style={{ fontSize: 12 }}>In the making</span>
              <div className="display" style={{ fontSize: 28, marginTop: 16 }}>{t}</div>
              <p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>{d}</p>
              <a href={`/contact?service=${s}`} className="making-link">Talk to us about it →</a>
            </div>
          ))}
        </div>
      </section>

      <EnquiryBanner service="general" cta="Start a project →" title={<>Like what you see?<br />Let&rsquo;s make yours next.</>} />
    </Page>
  );
}
