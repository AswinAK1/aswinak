import { profile } from "../utils/profile";

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.SITE_URL?.trim() || (vercelDomain ? `https://${vercelDomain}` : undefined);

export const siteUrl = configuredUrl ? new URL("/", configuredUrl) : undefined;
export const siteName = `${profile.name} Portfolio`;
export const siteTitle = `${profile.name} | Full-Stack Developer in Calicut, Kerala`;
export const siteDescription =
  "Explore Aswin AK’s portfolio of CRM SaaS platforms, real-time web apps, and client websites built with React, Next.js, and Node.js in Calicut, Kerala.";
