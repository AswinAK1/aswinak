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
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const socialImage = "/og-image.png";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: profile.name }],
  keywords: [
    profile.name,
    "Full-stack developer in Calicut",
    "Full-stack developer in Kozhikode",
    "React developer",
    "Next.js developer",
    "Node.js developer",
    "NestJS",
    "TypeScript",
    "MongoDB",
    "CRM SaaS development",
    "Multi-tenant SaaS",
    "REST API development",
    "Socket.IO",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: { "max-image-preview": "large" },
  verification: googleVerification ? { google: googleVerification } : undefined,
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    url: siteUrl?.href,
    title: siteTitle,
    description: siteDescription,
    siteName,
    locale: "en_IN",
    images: siteUrl ? [{ url: socialImage, width: 1200, height: 630, alt: `Portrait of ${profile.name}` }] : undefined,
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: siteTitle,
    description: siteDescription,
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
