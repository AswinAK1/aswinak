import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/funnel-sans";
import "@fontsource-variable/funnel-sans/wght-italic.css";
import "@fontsource-variable/jost";
import "@fontsource-variable/jost/wght-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "../index.css";
import { profile } from "../utils/profile";

const siteUrl = process.env.SITE_URL;
const title = `${profile.name} | ${profile.title}`;
const socialImage = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description: profile.description,
  authors: [{ name: profile.name }],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description: profile.description,
    siteName: profile.name,
    locale: "en_IN",
    images: siteUrl ? [{ url: socialImage, width: 1200, height: 630, alt: profile.name }] : undefined,
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title,
    description: profile.description,
    images: siteUrl ? [socialImage] : undefined,
  },
};

const initTheme = `
  (function () {
    var theme;
    try { theme = localStorage.getItem("theme"); } catch {}
    if (theme !== "light" && theme !== "dark") {
      theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;
  })();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
