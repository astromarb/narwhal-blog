import type { Metadata } from "next";
import { fieldModeBoot } from "../packages/ui/sites";
import { getSiteConfig } from "@/lib/site-config";
import LenisProvider from "@/components/LenisProvider";
import { SearchProvider } from "@/components/SearchProvider";
import "./globals.css";
import "../packages/ui/css/themes.css";

const siteFonts = "https://fonts.googleapis.com/css2?" + [
  "family=Caveat:wght@500;700",
  "family=Inter:wght@400;500;600;700",
  "family=Space+Grotesk:wght@400;500;600;700",
  "family=JetBrains+Mono:wght@400;500;600",
  "family=Newsreader:ital,wght@0,400;0,500;1,400",
  "display=swap",
].join("&");

export const metadata: Metadata = {
  title: "strata & signals · Marvin A. Lopez Acevedo",
  description: "Sporadic thoughts and ideas.",
  openGraph: {
    title: "Marvin A. Lopez Acevedo",
    description: "Sporadic thoughts and ideas.",
  },
  twitter: {
    title: "Marvin A. Lopez Acevedo",
    description: "Sporadic thoughts and ideas.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { colors: c, fontSizes: fs } = getSiteConfig();
  const cssOverrides = `
    html[data-field-mode="night"] {
      --paper:   ${c.paper};
      --paper-2: ${c.paper2};
      --paper-3: ${c.paper3};
      --ink:     ${c.ink};
      --ink-2:   ${c.ink2};
      --ink-3:   ${c.ink3};
      --a1:      ${c.a1};
      --a2:      ${c.a2};
      --a3:      ${c.a3};
    }
    :root {
      --hero-title-size: ${fs.heroTitle}px;
      --tagline-size: ${fs.tagline}px;
      --note-size: ${fs.noteText}px;
    }
  `.trim();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={siteFonts} />
        <script dangerouslySetInnerHTML={{ __html: fieldModeBoot }} />
      </head>
      <body>
        {/* Inline override sits after globals.css link so it wins on cascade */}
        <style dangerouslySetInnerHTML={{ __html: cssOverrides }} />
        <SearchProvider>
          <LenisProvider />
          {children}
        </SearchProvider>
      </body>
    </html>
  );
}
