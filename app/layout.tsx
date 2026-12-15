import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GOOGLE_SITE_VERIFICATION, KEYWORDS, PERSON, SITE_URL } from "../lib/site";
import "./globals.css";
import "./home.css";
import "./case.css";

const DEFAULT_TITLE = "Guru Prasad | Senior AI Full Stack Engineer & UX Designer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s | Guru Prasad" },
  description: PERSON.description,
  keywords: KEYWORDS,
  applicationName: "Guru Prasad Portfolio",
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Guru Prasad",
    title: DEFAULT_TITLE,
    description: PERSON.description,
    locale: "en_IN",
    firstName: "Guru",
    lastName: "Prasad",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Guru Prasad, Senior AI Full Stack Engineer and UX Designer" }],
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: PERSON.description, images: ["/og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/apple-touch-icon.png" },
};

/** Runs before hydration: enables JS-only styles and skips the intro on repeat visits in a session. */
const BOOT = `try{var d=document.documentElement;d.classList.add('gp-js');if(sessionStorage.getItem('gp-intro'))d.dataset.intro='seen'}catch(e){}`;

export const viewport: Viewport = { themeColor: "#14100c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" />
        <Script id="gp-boot" strategy="beforeInteractive">{BOOT}</Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
