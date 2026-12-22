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

const siteUrl = "https://saurabhdev-xi.vercel.app/";
const name = "Saurabh Raj Shekhar";
const title = `${name} — Full Stack & AI/ML Developer`;
const description = "CSE (Data Science) student at NSUT Delhi. Full-stack MERN developer building AI/ML tools, agentic systems, and algorithm visualizers.";
const socialImage = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: `${name} — ${description}`,
  authors: [{ name }],
  keywords: [name, "full stack developer", "MERN stack developer", "AI ML developer", "NSUT Delhi", "React developer", "portfolio"],
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: name,
    locale: "en_US",
    images: [{ url: socialImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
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
