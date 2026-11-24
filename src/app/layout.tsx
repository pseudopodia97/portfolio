import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import ContentContainer from "./core/ContentContainer";
import Header from "./core/Header";
import Footer from "./core/Footer";

const inter = Inter({ subsets: ["latin"] });

const title = "Sarthak Chitade";
const description = "Sarthak Chitade, Senior Frontend Engineer in Pune. React, Next.js, Angular and TypeScript, micro-frontends, web performance and AI agents for engineering workflows.";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
        <body className={inter.className}>
        <Header/>
          <ContentContainer>
            {children}
          </ContentContainer>
        <Footer/>
        </body>
    </html>
  );
}
