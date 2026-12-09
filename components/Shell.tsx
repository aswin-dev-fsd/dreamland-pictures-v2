import Link from "next/link";
import type { ReactNode } from "react";
import { divisions, type Theme } from "@/lib/site";
import { Clock } from "./Clock";
import { MobileMenu } from "./MobileMenu";
import { Reveal } from "./Reveal";
import "./shell.css";

export function LogoMark({ size = 9 }: { size?: number }) {
  const sq = { width: size, height: size, display: "block" } as const;
  return (
    <span aria-hidden="true" className="logo-mark" style={{ gridTemplateColumns: `repeat(2, ${size}px)` }}>
      <i style={{ ...sq, background: "var(--plum)" }} />
      <i style={{ ...sq, background: "var(--dl-blue)" }} />
      <i style={{ ...sq, background: "var(--sage)" }} />
      <i style={{ ...sq, background: "var(--terracotta)" }} />
    </span>
  );
}

type Active = "work" | "services" | "about" | "contact" | undefined;

export function Nav({ active, cta = "Start a project", ctaHref = "/contact" }: { active?: Active; cta?: string; ctaHref?: string }) {
  const link = (key: Active, href: string, label: string) => (
    <Link href={href} className={active === key ? "is-active" : undefined} aria-current={active === key ? "page" : undefined}>
      {label}
    </Link>
  );
  return (
    <div className="nav-wrap">
      <nav aria-label="Main" className="nav">
        <Link href="/" aria-label="Dreamland Pictures home" className="nav-logo">
          <LogoMark />
          <span>Dreamland</span>
        </Link>
        <div className="nav-links hide-m">
          {link("work", "/collection", "Work")}
          {link("services", "/#four-worlds", "Services")}
          {link("about", "/about", "About")}
          {link("contact", "/contact", "Contact")}
        </div>
        <Link href={ctaHref} className="btn btn-primary btn-sm">
          {cta}
        </Link>
        <MobileMenu />
      </nav>
    </div>
  );
}

/** Four-segment strip under the nav showing which division page you are on. */
export function DivisionStrip({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="division-strip">
      {[0, 1, 2, 3].map((i) => (
        <i key={i} className={i === index ? "on" : undefined} />
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link href="/contact" className="footer-big display">
          Let&rsquo;s make something. <span aria-hidden="true">→</span>
        </Link>
        <div className="g12 footer-cols">
          <div className="span-4">
            <div className="footer-name">
              <LogoMark size={8} /> Dreamland Pictures
            </div>
            <div style={{ marginTop: 8 }}>We Imagine. We Create. We Accelerate.</div>
            <div className="mono" style={{ marginTop: 18 }}>
              [City] · IST <Clock />
            </div>
          </div>
          <div className="span-2 footer-col">
            <span>Studio</span>
            <Link href="/collection">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="span-3 footer-col">
            <span>Services</span>
            {divisions.map((d) => (
              <Link key={d.key} href={d.href}>
                {d.label} — {d.name}
              </Link>
            ))}
          </div>
          <div className="span-3 footer-col">
            <span>Connect</span>
            <a href="#">[Instagram]</a>
            <a href="#">[LinkedIn]</a>
            <a href="#">[Behance]</a>
            <a href="#">[YouTube]</a>
          </div>
        </div>
        <div className="footer-legal">© 2026 Dreamland Pictures</div>
      </div>
    </footer>
  );
}

export function Page({
  theme,
  active,
  cta,
  ctaHref,
  strip,
  hideNav,
  children,
}: {
  theme: Theme;
  active?: Active;
  cta?: string;
  ctaHref?: string;
  strip?: number;
  hideNav?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="page" data-theme={theme}>
      {!hideNav && <Nav active={active} cta={cta} ctaHref={ctaHref} />}
      {strip !== undefined && <DivisionStrip index={strip} />}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Reveal />
    </div>
  );
}
