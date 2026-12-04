import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Bricolage_Grotesque, DM_Serif_Display, Space_Mono, Syne, Unbounded } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

// The six headline fonts (see src/data/fonts.ts). Each is declared here but a browser only downloads the one in use.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", preload: false });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", display: "swap", preload: false });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap", preload: false });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap", preload: false });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://lfrstudio.pages.dev"),
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    title: "LFR Studios",
    description: "Need something? We got you.",
    url: "/",
    siteName: "LFR Studios",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, type: "image/png", alt: "LFR Studios — We got you." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LFR Studios",
    description: "Need something? We got you.",
    images: [{ url: "/og.png", alt: "LFR Studios — We got you." }],
  },
};
export const viewport: Viewport = { themeColor: SITE.colors.bg };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [archivo, anton, bricolage, unbounded, syne, serif, mono].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <head>
        <link rel="preload" as="image" href="/images/lfr-robot.webp" type="image/webp" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
