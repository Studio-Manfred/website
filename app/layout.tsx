import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";
import "./globals.css";
import "@studio-manfred/manfred-design-system/styles";
import { CursorBlob } from "@/components/CursorBlob";
import { CustomCursor } from "@/components/CustomCursor";

// Downloaded at build time and served from our own domain. The design system
// tokens and the Marquee canvas use it by its name, "Host Grotesk". Few pages
// use italic, so it is not preloaded.
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], display: "swap" });
const hostGroteskItalic = Host_Grotesk({ subsets: ["latin"], style: "italic", display: "swap", preload: false, variable: "--font-host-grotesk-italic" });

// The same font as the token, plus a fallback with the same size, so the text
// does not move when the font arrives.
const fontToken = { "--font-family-base": `${hostGrotesk.style.fontFamily}, sans-serif` } as CSSProperties;

export const metadata: Metadata = {
  title: "Studio Manfred — Building Better Product Companies",
  description:
    "Manfred creates impact through leadership, customer research and product design. Our mission is to make the product world more customer driven.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full light ${hostGroteskItalic.variable}`} style={fontToken}>
      <head>
        <script
          defer
          src="/js/t.js"
          data-site="studiomanfred.com"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CursorBlob />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
