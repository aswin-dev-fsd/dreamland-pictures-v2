// Studio contact details. Real values come from environment variables (see .env.example);
// until then the site shows [placeholders].

export const site = {
  whatsapp: process.env.NEXT_PUBLIC_STUDIO_WHATSAPP ?? "",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_STUDIO_PHONE ?? "",
};

export const display = {
  whatsapp: site.whatsapp ? `+${site.whatsapp}` : "[+91 00000 00000]",
  email: site.email || "[hello@yourdomain]",
  phone: site.phone || "[phone]",
};

export function whatsappHref(service?: string) {
  const text = `Hi Dreamland, I'm interested in ${service ?? "working with you"}.`;
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "/contact";
}
export const mailHref = site.email ? `mailto:${site.email}` : "/contact";
export const telHref = site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : "/contact";

export type Theme = "home" | "form" | "build" | "production";

export const divisions = [
  { key: "form", name: "FORM", label: "Branding", href: "/capabilities/form", color: "var(--form)" },
  { key: "build", name: "BUILD", label: "Websites & Software", href: "/capabilities/build", color: "var(--build)" },
  { key: "reach", name: "REACH", label: "Marketing", href: "/capabilities/reach", color: "var(--reach)" },
  { key: "production", name: "PRODUCTION", label: "Films", href: "/capabilities/production", color: "var(--production)" },
] as const;
