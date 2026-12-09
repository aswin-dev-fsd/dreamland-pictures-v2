import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";

// Fonts come from DLP v1: Fraunces (display), Inter Tight (body), JetBrains Mono (labels).
const display = localFont({
  src: [
    { path: "./fonts/fraunces-display-normal.woff2", style: "normal", weight: "300 700" },
    { path: "./fonts/fraunces-display-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const body = localFont({
  src: "../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Dreamland Pictures — An Integrated Creative Growth Company",
    template: "%s | Dreamland Pictures",
  },
  description:
    "We turn ideas into identities, experiences, systems and stories that move businesses forward.",
  openGraph: { type: "website", siteName: "Dreamland Pictures" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organisation = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dreamland Pictures",
    slogan: "We Imagine. We Create. We Accelerate.",
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
