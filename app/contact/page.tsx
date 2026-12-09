import type { Metadata } from "next";
import { Page } from "@/components/Shell";
import { Faq, Media } from "@/components/Bits";
import { EnquiryForm } from "@/components/EnquiryForm";
import { display, mailHref, telHref, whatsappHref } from "@/lib/site";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact — Start a project",
  description: "Have an idea, a business challenge or a story you want to bring to life? Tell us about it.",
};

export default function Contact() {
  return (
    <Page theme="home" active="contact" ctaHref="#form">
      <section className="wrap center contact-hero">
        <div aria-hidden="true" className="contact-glow" />
        <h1 className="h1 contact-h1">Every great project begins <span className="hi">with a conversation.</span></h1>
        <p className="lead" style={{ margin: "20px auto 0" }}>
          Have an idea, a business challenge or a story you want to bring to life? We would love to hear about it.
        </p>
      </section>

      <section id="form" className="wrap g12 contact-main" style={{ scrollMarginTop: 100 }}>
        <div className="span-5 contact-side">
          <a href={whatsappHref()} className="contact-card contact-wa">
            <span aria-hidden="true" className="contact-ico">W</span>
            <div><div className="display contact-label">Chat on WhatsApp</div><div style={{ fontSize: 14 }}>{display.whatsapp}</div></div>
          </a>
          <a href={telHref} className="contact-card card">
            <span aria-hidden="true" className="contact-ico">☎</span>
            <div><div className="display contact-label">Call us</div><div className="muted" style={{ fontSize: 14 }}>{display.phone}</div></div>
          </a>
          <a href={mailHref} className="contact-card card">
            <span aria-hidden="true" className="contact-ico">@</span>
            <div><div className="display contact-label">Email</div><div className="muted" style={{ fontSize: 14 }}>{display.email}</div></div>
          </a>
          <div className="contact-card card" style={{ display: "block" }}>
            <div className="display contact-label">Studio</div>
            <div className="muted" style={{ fontSize: 14 }}>[Address] · [Mon–Sat, 10:00–19:00 IST]</div>
            <Media label="Map" ratio="16 / 7" style={{ marginTop: 14, borderRadius: 16, justifyContent: "center", alignItems: "center" }} />
          </div>
        </div>
        <div className="span-7">
          <EnquiryForm variant="full" readParams />
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 100 }}>
        <h2 className="display" style={{ fontSize: 40 }}>What happens next</h2>
        <div className="g12" style={{ marginTop: 26 }}>
          {[["01", "We reply", "Within [1 working day], on email or WhatsApp."], ["02", "Discovery call", "A [30-minute] call to understand your goals."], ["03", "Proposal", "Scope, timeline and cost, clearly laid out."]].map(([n, t, d]) => (
            <div key={n} className="span-4 card" style={{ padding: 26 }}>
              <div className="mono hi">{n}</div>
              <div className="display" style={{ fontSize: 24, marginTop: 14 }}>{t}</div>
              <div className="muted" style={{ fontSize: 15 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 56, maxWidth: 820 }}>
          <Faq items={["How quickly can we start?", "Do you work with clients outside our city?", "What should I prepare before the call?"]} />
        </div>
      </section>
    </Page>
  );
}
