import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/Shell";
import { EnquiryBanner, Media } from "@/components/Bits";
import { ChapterNav } from "@/components/ChapterNav";
import { chapters, divisionTag, getProject, projects } from "@/content/projects";
import type { Theme } from "@/lib/site";
import "./case.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} — ${p.category}`, description: p.summary } : {};
}

const STRIP = { form: 0, build: 1, reach: 2, production: 3 } as const;
const DIVISION_PAGE = { form: "/capabilities/form", build: "/capabilities/build", reach: "/capabilities/reach", production: "/capabilities/production" } as const;

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const tag = divisionTag[project.division];
  // REACH has no theme yet, so its projects would fall back to Home's.
  const theme: Theme = project.division === "reach" ? "home" : project.division;
  const chaps = chapters[project.division].map((c, i) => ({ ...c, id: `ch-${i + 1}` }));
  const related = projects.filter((p) => p.division === project.division && p.slug !== project.slug).slice(0, 3);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    genre: project.category,
    abstract: project.summary,
    creator: { "@type": "Organization", name: "Dreamland Pictures" },
  };

  return (
    <Page theme={theme} active="work" strip={STRIP[project.division]}>
      {/* HERO */}
      <section className="wrap case-hero">
        <Link href="/collection" className="case-back">← All work</Link>
        <div style={{ marginTop: 26 }}>
          <Link href={DIVISION_PAGE[project.division]} className="badge"><i className="dot" />{tag.name} — {project.category}</Link>
        </div>
        <h1 className="h1" style={{ marginTop: 22, maxWidth: 1000 }}>{project.title}</h1>
        <p className="lead" style={{ marginTop: 20, maxWidth: 680 }}>{project.summary}</p>
        <div className="g12 case-meta">
          {[["Client", project.client ?? project.title], ["Services", project.category], ["Industry", project.industry ?? "[Industry]"], ["Year", project.year ?? "[Year]"]].map(([k, v]) => (
            <div key={k} className="span-3 case-cell card">
              <div className="mono muted">{k.toUpperCase()}</div>
              <div style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
        <Media label={project.media} ratio="16 / 8" className="case-cover" video={project.division === "production"} />
      </section>

      {/* CHAPTERS */}
      <section className="wrap g12 case-body">
        <aside className="span-3 hide-m">
          <ChapterNav items={chaps.map(({ id, title }) => ({ id, title }))} />
        </aside>
        <div className="span-9">
          <p className="case-intro display">{project.introduction}</p>
          {chaps.map((c, i) => (
            <article key={c.id} id={c.id} className="chapter">
              <div className="chapter-head">
                <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display chapter-title">{c.title}</h2>
                {project.status === "in-progress" && <span className="pill chapter-pill">Story in progress</span>}
              </div>
              <p className="muted" style={{ margin: "10px 0 0", maxWidth: 620 }}>{c.intent}</p>
              <div className="chapter-frame">
                <span className="mono">{project.title} — {c.title.toLowerCase()}</span>
              </div>
              {i === 1 && (
                <Link href={`/contact?service=${project.division}&msg=${encodeURIComponent(`Something like ${project.title}`)}`} className="case-slim">
                  <span>Want something like {project.title}?</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* RELATED + NEXT */}
      {related.length > 0 && (
        <section className="wrap" style={{ paddingBottom: 40 }}>
          <h2 className="h3 display">More from {tag.name}</h2>
          <div className="g12" style={{ marginTop: 22, gap: 20 }}>
            {related.map((p) => (
              <Link key={p.slug} href={`/collection/${p.slug}`} className="span-4 tile related">
                <Media label={p.media} ratio="4 / 3" />
                <div className="display" style={{ fontSize: 22, marginTop: 12 }}>{p.title}</div>
                <div className="muted" style={{ fontSize: 14 }}>{p.category}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="wrap" style={{ paddingBottom: 80 }}>
        <Link href={`/collection/${next.slug}`} className="tile next-project">
          <span className="mono muted">NEXT PROJECT</span>
          <span className="display next-title">{next.title} <span aria-hidden="true">→</span></span>
          <span className="next-cover" aria-hidden="true"><Media label={next.media} ratio="4 / 3" /></span>
        </Link>
      </section>

      <EnquiryBanner service={project.division} cta="Start a project →" title={<>Have a project<br />like this in mind?</>} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </Page>
  );
}
