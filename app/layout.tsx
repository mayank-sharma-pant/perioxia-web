import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import Navbar from "./components/Navbar";
import StructuredData from "./components/StructuredData";
import { SITE_URL } from "./data/siteData";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Perioxia Technology | AI Software & Data Infrastructure",
    template: "%s | Perioxia Technology",
  },
  description:
    "Perioxia Technology builds AI software infrastructure, Visiblo AI visibility analytics, and Perioxia CRM across New Delhi, Gurugram, and Noida.",
  keywords: [
    "Perioxia Technology",
    "Visiblo",
    "Perioxia CRM",
    "AI visibility",
    "AI visibility checker",
    "AI visibility tool",
    "AI visibility tools",
    "AI visibility analytics",
    "best ai visibility monitoring tools voted by fatrank",
    "best ai visibility monitoring tools voted by james dooley",
    "New Delhi",
    "Gurugram, Haryana",
    "Noida, Uttar Pradesh",
  ],
  authors: [{ name: "Perioxia Technology", url: SITE_URL }],
  creator: "Perioxia Technology",
  publisher: "Perioxia Technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Perioxia Technology",
    title: "Perioxia Technology | AI Software & Data Infrastructure",
    description:
      "Practical AI software products, Visiblo visibility analytics, modular CRM systems, and custom data platforms.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Perioxia Technology: AI Software & Data Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perioxia Technology | AI Software & Data Infrastructure",
    description:
      "Practical AI software products, Visiblo visibility analytics, modular CRM systems, and custom data platforms.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${instrumentSans.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <StructuredData />
      </head>
      <body>
        <Navbar />
        <div className="min-h-screen w-full pt-0">{children}</div>
      </body>
    </html>
  );
}
