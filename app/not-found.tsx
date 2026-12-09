import Link from "next/link";
import { Page } from "@/components/Shell";

export default function NotFound() {
  return (
    <Page theme="home">
      <section className="wrap center" style={{ paddingTop: 120, paddingBottom: 120 }}>
        <span className="badge"><i className="dot" />404</span>
        <h1 className="h2" style={{ marginTop: 20 }}>This page doesn&rsquo;t exist <span className="hi">(yet).</span></h1>
        <p className="lead" style={{ margin: "18px auto 0" }}>It may still be in the making. Try one of our four worlds, or tell us what you were looking for.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30, flexWrap: "wrap" }}>
          <Link href="/capabilities/form" className="btn btn-ghost">FORM</Link>
          <Link href="/capabilities/build" className="btn btn-ghost">BUILD</Link>
          <Link href="/capabilities/production" className="btn btn-ghost">PRODUCTION</Link>
          <Link href="/contact" className="btn btn-primary">Start a project →</Link>
        </div>
      </section>
    </Page>
  );
}
