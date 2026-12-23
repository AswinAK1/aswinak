import PortfolioShell from "../components/PortfolioShell";
import Hero from "../components/Home/Hero";
import Projects from "../components/Home/Projects";
import Skills from "../components/Home/Skills";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import Contact from "../components/Home/Contact";
import type { projectItem } from "../utils/constants";
import { profile } from "../utils/profile";
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl?.href,
  name: siteTitle,
  description: siteDescription,
  inLanguage: "en-IN",
  isPartOf: siteUrl ? {
    "@type": "WebSite",
    url: siteUrl.href,
    name: siteName,
  } : undefined,
  mainEntity: {
    "@type": "Person",
    "@id": siteUrl ? new URL("#aswin-ak", siteUrl).href : undefined,
    name: profile.name,
    url: siteUrl?.href,
    image: siteUrl ? new URL(profile.portrait, siteUrl).href : undefined,
    jobTitle: profile.title,
    description: profile.description,
    sameAs: [profile.linkedin, profile.github, profile.instagram],
    homeLocation: { "@type": "Place", name: profile.location },
    knowsAbout: ["React", "Next.js", "Node.js", "NestJS", "REST APIs", "CRM SaaS", "Socket.IO"],
    worksFor: {
      "@type": "Organization",
      name: "Luzid Craft Business Solutions LLP",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "MES Arts and Science College, Chathamangalam",
    },
  },
};

const projects: projectItem[] = [
  {
    title: "ScaleUp Business Suite CRM",
    description:
      "Built a multi-tenant CRM SaaS platform for ScaleUp Business Builders with lead management, sales pipelines, reporting dashboards, and company-specific data management. Integrated AI-powered lead analysis and automated business insights.",
    tech: ["Multi-tenant SaaS", "CRM", "Workflow automation", "AI integration"],
    link: "https://app.scaleupbusinesssuite.com/",
    gradientFrom: "#273c4a",
    gradientTo: "#151c24",
    status: "completed",
    projectType: "client",
  },
  {
    title: "ScaleUp CRM Admin Panel",
    description:
      "Worked on the central administration panel that gives ScaleUp administrators full control over the CRM SaaS platform.",
    tech: ["SaaS administration", "Admin panel"],
    link: "https://saas-admin.scaleupbusinesssuite.com/",
    linkLabel: "Open Admin Panel",
    gradientFrom: "#3a3550",
    gradientTo: "#1b1726",
    status: "completed",
    projectType: "client",
  },
  {
    title: "Love & Ring",
    description:
      "Developed the user-facing and admin panels for a matrimony platform and integrated REST APIs. Added real-time audio and video calls with ZEGOCLOUD, live chat with Socket.IO, and SMS-based OTP verification through third-party services.",
    tech: ["REST APIs", "ZEGOCLOUD", "Socket.IO", "SMS OTP"],
    link: "https://loveandring.com/",
    gradientFrom: "#663c4d",
    gradientTo: "#2d1b27",
    status: "completed",
    projectType: "client",
  },
  {
    title: "Zakhariya SV Consulting",
    description:
      "Worked on a consulting website for psychologist Zakhariya SV, giving visitors a place to learn about the practice and get in touch.",
    tech: [],
    link: "https://www.zakhariyasv.in/",
    gradientFrom: "#385450",
    gradientTo: "#1a2926",
    status: "completed",
    projectType: "client",
  },
  {
    title: "ActiveBytes CYBOT",
    description:
      "Worked as a frontend developer on the software landing page for CYBOT, a cybersecurity threat management platform, using Material UI and related frontend tools. Also developed cybersecurity dashboards and integrated threat monitoring, analytics, and security management features.",
    tech: ["Material UI", "Frontend development", "Dashboard UI"],
    link: "https://active-bytes.com/",
    linkLabel: "Visit ActiveBytes",
    gradientFrom: "#263b60",
    gradientTo: "#131c32",
    status: "completed",
    projectType: "client",
  },
];

export default function Home() {
  return (
    <PortfolioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Projects projects={projects} />
      <Skills />
      <About />
      <Services />
      <Contact />
    </PortfolioShell>
  );
}
