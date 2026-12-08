import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Martian_Mono, Unbounded } from "next/font/google";
import "./globals.scss";
import ContentContainer from "./core/ContentContainer";
import Header from "./core/Header";
import Footer from "./core/Footer";
import MotionProvider from "./shared/components/MotionProvider";

// Display: round and heavy, to sit beside the chomper. Body: a face designed for legibility.
// Mono: only for dates, numbers and the status line.
const display = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Sarthak Chitade";
const description = "Sarthak Chitade, Senior Frontend Engineer in Pune. 7+ years of React, Next.js and Angular, plus the AI agents, tests and release pipelines that help teams ship without breaking things.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sarthakchitade.in"),
  title,
  description,
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    images: [{ url: "/Profile_photo.jpg", alt: "Sarthak Chitade" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/Profile_photo.jpg"],
  },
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
        <MotionProvider>
          <Header />
          <ContentContainer>{children}</ContentContainer>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
