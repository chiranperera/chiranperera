import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { SITE_URL } from "@/lib/site";
import { LINKS } from "@/lib/data";

const TITLE = "Chiran Perera — UX/UI designer & product builder";
const DESC = "UX/UI designer who researches, designs and builds. Spotlight: Sarisara Lanka, a live travel platform for Sri Lanka designed and built end to end. Client designer on 99designs since 2016, rated 5.0 from 21 reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s — Chiran Perera" },
  description: DESC,
  keywords: [
    "Chiran Perera", "UX designer", "UI designer", "UX/UI", "product designer", "design systems",
    "UX research", "Sarisara Lanka", "99designs", "Sri Lanka",
  ],
  authors: [{ name: "Chiran Perera" }],
  creator: "Chiran Perera",
  openGraph: { type: "website", title: TITLE, description: DESC, siteName: "Chiran Perera", locale: "en_GB" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Chiran Perera",
  url: SITE_URL,
  jobTitle: "UX/UI Designer",
  worksFor: { "@type": "Organization", name: "Sarisara Lanka", url: LINKS.sarisara },
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  knowsAbout: ["UX research", "UX/UI design", "Design systems", "Prototyping", "Accessibility", "Design evaluation", "AI-assisted product development"],
  sameAs: [LINKS.ninetyNine, LINKS.behance, LINKS.github, ...(LINKS.linkedin ? [LINKS.linkedin] : [])],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Stolzl — Adobe Fonts / Typekit (domain-locked: authorize this domain in Adobe Fonts) */}
        <link rel="preconnect" href="https://use.typekit.net" />
        <link rel="stylesheet" href="https://use.typekit.net/uqp8dyo.css" />
        {/* Space Mono — Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
