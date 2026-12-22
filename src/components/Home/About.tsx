const experience = [
  {
    role: "Full Stack Developer",
    company: "Luzid Craft Business Solutions LLP",
    period: "Dec 2024 – Present",
    highlights: [
      "Build full-stack applications with React, Next.js, NestJS, Node.js, and TypeScript.",
      "Design REST APIs, manage MongoDB databases, and implement multi-tenant architecture for SaaS applications.",
      "Develop CRM modules for lead management, sales pipelines, reporting, and workflow automation.",
      "Integrate third-party services, real-time features with Socket.IO, and AI features with OpenAI APIs.",
      "Manage production deployments on AWS EC2 and S3 with Nginx, PM2, and SSL configuration.",
    ],
  },
  {
    role: "Full Stack Intern",
    company: "LevelX",
    period: "Jan 2024 – Nov 2024",
    highlights: [
      "Built responsive applications with React, Node.js, Express.js, and MongoDB.",
      "Developed authenticated REST APIs and database operations for e-commerce, food delivery, video playback, and real-time chat projects.",
      "Integrated third-party APIs, file uploads with Multer, and OTP-based authentication.",
      "Collaborated with the development team to debug issues, test features, and deliver project requirements.",
    ],
  },
];

const education = [
  {
    degree: "MBA, Marketing Management",
    institution: "IGNOU",
    period: "Jan 2023 – Present",
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    institution: "MES Arts and Science College, Chathamangalam",
    period: "Jan 2019 – Jan 2022",
  },
];

const languages = ["Malayalam (native)", "English (fluent)", "Hindi (B2)"];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-24">
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
        <h2 id="about-heading" className="font-funnel text-[clamp(3.3rem,8vw,6rem)] font-black leading-none tracking-tight">
          About
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I’m a full-stack developer based in Calicut, Kerala. I build secure,
          scalable web applications across CRM, cybersecurity, matrimony,
          medical AI, and custom software. My work spans frontend development,
          API design, debugging, workflow automation, and cloud deployment.
        </p>
      </section>

      <section id="experience" aria-labelledby="experience-heading" className="mt-14 scroll-mt-24 lg:mt-20">
        <h2 id="experience-heading" className="font-funnel text-3xl font-bold tracking-tight sm:text-4xl">
          Professional experience
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {experience.map(({ role, company, period, highlights }) => (
            <article key={company} className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <p className="text-sm text-muted-foreground sm:pt-1">{period}</p>
              <div>
                <h3 className="font-funnel text-xl font-bold">{role}</h3>
                <p className="mt-1 font-medium text-muted-foreground">{company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-12 grid gap-10 md:grid-cols-[2fr_1fr] lg:mt-16">
        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className="font-funnel text-3xl font-bold tracking-tight">Education</h2>
          <ul className="mt-4 space-y-5">
            {education.map(({ degree, institution, period }) => (
              <li key={degree}>
                <h3 className="font-semibold">{degree}</h3>
                <p className="text-muted-foreground">{institution}</p>
                <p className="mt-1 text-sm text-muted-foreground">{period}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="languages-heading">
          <h2 id="languages-heading" className="font-funnel text-3xl font-bold tracking-tight">Languages</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {languages.map((language) => <li key={language}>{language}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
