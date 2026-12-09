import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { whatsappHref } from "@/lib/site";

/** Media placeholder. Shows the label until a real image/video is dropped in /public/media/<page>/. */
export function Media({
  label,
  ratio,
  src,
  video,
  className = "",
  style,
}: {
  label: string;
  ratio?: string;
  src?: string;
  video?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const s: CSSProperties = { ...(ratio ? { aspectRatio: ratio } : {}), ...style };
  if (src && video) {
    return (
      <video className={`media ${className}`} style={{ ...s, objectFit: "cover", padding: 0 }} src={src}
        muted loop playsInline autoPlay preload="none" aria-label={label} />
    );
  }
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`media ${className}`} style={{ ...s, objectFit: "cover", padding: 0 }} src={src} alt={label} loading="lazy" />;
  }
  return (
    <div className={`media ${className}`} style={s} role="img" aria-label={`${label} (placeholder)`}>
      {label}
    </div>
  );
}

export function Faq({ items }: { items: string[] }) {
  return (
    <div className="faq" style={{ borderTop: "1px solid var(--line-2)" }}>
      {items.map((q) => (
        <details key={q}>
          <summary>
            {q}
            <span className="plus" aria-hidden="true">+</span>
          </summary>
          <p>[Team to write the answer.]</p>
        </details>
      ))}
    </div>
  );
}

/** Closing call-to-action panel used at the end of the service pages. */
export function EnquiryBanner({
  title,
  cta,
  service,
}: {
  title: ReactNode;
  cta: string;
  service: string;
}) {
  return (
    <section className="wrap" style={{ paddingBottom: 90 }}>
      <div className="banner stack-m">
        <h2 className="display banner-title">{title}</h2>
        <div className="banner-actions">
          <Link href={`/contact?service=${service}`} className="btn banner-main">{cta}</Link>
          <a href={whatsappHref()} className="btn banner-alt">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
