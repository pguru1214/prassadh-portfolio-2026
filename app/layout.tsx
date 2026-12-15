import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import "./home.css";
import "./case.css";

export const metadata: Metadata = {
  title: "Guru Prasad | Senior AI Full Stack Engineer",
  description: "Guru Prasad is a Senior AI Full Stack Engineer and UX designer building RAG, agentic AI and MCP-powered products with React, TypeScript, Python and FastAPI.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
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
