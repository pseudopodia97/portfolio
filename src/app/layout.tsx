import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Martian_Mono, Unbounded } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.scss";
import ContentContainer from "./core/ContentContainer";
import Header from "./core/Header";
import Footer from "./core/Footer";
import MotionProvider from "./shared/components/MotionProvider";
import { EMAIL, GITHUB, LINKEDIN } from "./shared/content";

// Display: round and heavy, to sit beside the chomper. Body: a face designed for legibility.
// Mono: only for dates, numbers and the status line.
const display = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const SITE = "https://www.sarthakchitade.in";
const title = "Sarthak Chitade, lead frontend engineer";
const description = "Lead frontend engineer: Angular, React, AI agents for dev teams. Available for freelance and full-time.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: "/" },
  // The share image is drawn in opengraph-image.tsx; Next adds it to both cards.
  openGraph: { type: "profile", url: "/", siteName: "Sarthak Chitade", title, description },
  twitter: { card: "summary_large_image", title, description },
};

/** Who this site is about, for search engines. Only facts that are on the page. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sarthak Chitade",
  url: SITE,
  image: `${SITE}/Profile_photo.jpg`,
  jobTitle: "Frontend engineer",
  description,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: [LINKEDIN, GITHUB],
  knowsAbout: ["Angular", "React", "Next.js", "TypeScript", "Micro-frontends", "Frontend performance", "Design systems", "AI agents for engineering teams", "Playwright"],
};

export const viewport: Viewport = {
  themeColor: "#0B0D12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <MotionProvider>
          <Header />
          <ContentContainer>{children}</ContentContainer>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
