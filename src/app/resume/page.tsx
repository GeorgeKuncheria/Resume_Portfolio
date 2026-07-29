import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume — George Chempumthara",
  description:
    "Work experience, education, and technical skills of George Chempumthara, AI Engineer.",
};

const experience = [
  {
    role: "AI Engineer",
    org: "Research Net AI",
    location: "Chicago, IL",
    period: "March 2026 — Present",
    bullets: [
      "Designed a multimodal Natural Language Understanding engine that resolves text coreferences and maps complex document relationships, mapping the data into both graph and vector databases for highly contextual user searches.",
      "Established an asynchronous, containerized data ingestion system via FastAPI and ArtemisMQ, allowing the platform to reliably process heavy PDF uploads and smoothly distribute text-chunking workloads to background ML workers.",
    ],
  },
  {
    role: "Software Developer Intern",
    org: "Intellifly.app",
    location: "Chicago, IL",
    period: "January 2025 — June 2025",
    bullets: [
      "Engineered a Python Flask chatbot utilizing fine-tuned OpenAI models and Amadeus API integration to deliver advanced, real-time conversational flight data and booking functionality.",
      "Architected a GraphQL API Gateway and a high-performance Fastify (Node.js) REST API, unifying 5+ microservices and reducing frontend data-fetching requests by 40%.",
      "Optimized infrastructure by migrating primary databases to PostgreSQL on GCP and containerizing services with Docker, resolving critical persistence issues and ensuring deployment consistency.",
      "Orchestrated backend services on Google Kubernetes Engine (GKE), leveraging automated scaling and container lifecycles to boost system uptime to over 90% within an Agile Scrum environment.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Verity Solutions LLC",
    location: "Qatar",
    period: "July 2022 — March 2023",
    bullets: [
      "Delivered ReactJS data tables and forms integrated with predictive models for budget and inventory tracking, accelerating client data analysis and improving decision-making efficiency.",
      "Fortified application security and performance by implementing robust authentication and optimizing Spring Boot microservices, resulting in an 80% reduction in unauthorized access incidents.",
      "Streamlined CI/CD workflows by migrating version control to Bitbucket and automating deployments with Jenkins, which cut total deployment time by 90%.",
    ],
  },
];

const education = [
  {
    school: "Northeastern University",
    location: "Boston, MA",
    degree: "MS, Computer Engineering Systems",
    period: "September 2023 — December 2025",
    detail:
      "Relevant coursework: Program Structures & Algorithms, Web Design & User Experience, Generative AI and Tools, Parallel Computing in AI & Machine Learning.",
  },
  {
    school: "Vellore Institute of Technology",
    location: "Vellore, India",
    degree: "BTech, Computer Engineering",
    period: "July 2018 — May 2022",
    detail: null,
  },
];

const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Web Tech & Databases",
    items: [
      "React",
      "Next.js",
      "Fastify",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      "AWS (EC2, S3, RDS, ECR, Amplify, API Gateway)",
      "GCP (GKE, PostgreSQL)",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "LLMs",
      "RAG",
      "LangChain",
      "Pinecone",
      "PyTorch",
      "SciKit-Learn",
      "OpenAI",
      "Claude Code",
      "GitHub Copilot",
    ],
  },
  {
    category: "DevOps & Tools",
    items: [
      "Jenkins",
      "GitHub Actions",
      "Bitbucket",
      "Prisma ORM",
      "Redux Toolkit",
      "RTK Query",
      "Jest",
    ],
  },
];

function Timeline({
  entries,
}: {
  entries: {
    title: string;
    subtitle: string;
    period: string;
    bullets?: string[];
    detail?: string | null;
  }[];
}) {
  return (
    <ol className="relative space-y-12 border-l border-line pl-10">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="relative">
          <span className="absolute -left-[46px] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-signal" />
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-graphite">
            {entry.period}
          </p>
          <h3 className="mt-1.5 font-display text-xl text-ink">
            {entry.title}
          </h3>
          <p className="font-mono text-[13px] text-signal-ink">
            {entry.subtitle}
          </p>
          {entry.detail && (
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-graphite">
              {entry.detail}
            </p>
          )}
          {entry.bullets && (
            <ul className="mt-3 max-w-2xl space-y-2">
              {entry.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 text-[15px] leading-relaxed text-graphite"
                >
                  <span
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-line"
                    aria-hidden="true"
                  />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">
            Resume
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Experience &amp; background
          </h1>
        </div>
        <a
          href="/resume.pdf"
          download
          className="group flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-[13px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-signal hover:bg-signal-soft hover:text-signal-ink"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 1.5v9m0 0L4.5 7M8 10.5L11.5 7M2 13.5h12"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Download PDF
        </a>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl italic text-ink">
          Work Experience
        </h2>
        <div className="mt-8">
          <Timeline
            entries={experience.map((e) => ({
              title: e.role,
              subtitle: `${e.org} — ${e.location}`,
              period: e.period,
              bullets: e.bullets,
            }))}
          />
        </div>
      </section>

      <section className="mt-20 border-t border-line pt-16">
        <h2 className="font-display text-2xl italic text-ink">Education</h2>
        <div className="mt-8">
          <Timeline
            entries={education.map((e) => ({
              title: e.degree,
              subtitle: `${e.school} — ${e.location}`,
              period: e.period,
              detail: e.detail,
            }))}
          />
        </div>
      </section>

      <section className="mt-20 border-t border-line pt-16">
        <h2 className="font-display text-2xl italic text-ink">
          Skills &amp; Expertise
        </h2>
        <div className="mt-8 space-y-8">
          {skills.map((group) => (
            <div key={group.category}>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-graphite">
                {group.category}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[13px] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
