import type { Metadata } from "next";
import Image from "next/image";
import { ProjectGraphic } from "@/components/project-graphic";

export const metadata: Metadata = {
  title: "Projects — George Chempumthara",
  description:
    "Selected AI and full-stack projects by George Chempumthara, including multimodal sentiment analysis, RAG systems, distributed model training, and generative image tooling.",
};

const projects = [
  {
    name: "Multimodal AI Video Sentiment SaaS",
    image: "/projects/sentiment-analysis.png",
    period: "February 2026 — March 2026",
    stack: ["PyTorch", "BERT", "AWS SageMaker", "S3", "Next.js"],
    bullets: [
      "Built a multimodal deep learning model in PyTorch utilizing BERT for text embeddings alongside custom audio and video feature extraction pipelines, maintaining an 86% accuracy rate in unified sentiment and emotion classification.",
      "Orchestrated an end-to-end MLOps pipeline utilizing AWS SageMaker and S3 for distributed training on the MELD dataset, deploying high-availability endpoints optimized for real-time, low-latency inference.",
      "Launched a secure, full-stack SaaS platform using the T3 Stack (Next.js, React, Tailwind CSS) and Auth.js, featuring secure API key management, real-time analytics dashboards, and automated usage quota tracking.",
    ],
    href: "https://github.com/GeorgeKuncheria/AI-MultiModal-Sentiment-Analysis",
  },
  {
    name: "RAG-based Clinical Query Assistant",
    image: "/projects/medical-chatbot.png",
    period: "May 2025 — June 2025",
    stack: ["LangChain", "OpenAI", "Pinecone", "AWS"],
    bullets: [
      "Launched a real-time clinical chat interface using OpenAI GPT and Pinecone, driving a 40% improvement in search precision over traditional keyword search while maintaining sub-second query latency.",
      "Streamlined application delivery by setting up a CI/CD pipeline with GitHub Actions and Docker on AWS ECR/EC2, cutting deployment times from hours to minutes and guaranteeing environment reliability.",
    ],
    href: "https://github.com/GeorgeKuncheria/MedicalChatBot",
  },
  {
    name: "AI-Powered Image Extension Platform",
    image: "/projects/imaginify.png",
    period: "July 2024 — August 2024",
    stack: ["Next.js 14", "Cloudinary AI", "Stripe", "MongoDB"],
    bullets: [
      "Constructed a robust TypeScript and Next.js 14 application to manage user profiles and metadata in MongoDB, securing credit-based Stripe transactions through Clerk authentication.",
      "Optimized the core AI interface by embedding Cloudinary generative APIs alongside custom Server Actions, driving sub-2-second processing times and slashing client-side latency by 30%.",
    ],
    href: "https://github.com/GeorgeKuncheria/Imaginify",
  },
  {
    name: "Histopathologic Cancer Detection with Multi-GPU Training",
    image: null,
    period: "February 2026",
    stack: ["PyTorch", "DDP / FSDP", "Multiprocessing", "CUDA"],
    bullets: [
      "Engineered a distributed training pipeline for a custom CNN classifying 287K+ histopathologic image patches (Oral Squamous Cell Carcinoma vs. Normal), benchmarking PyTorch Distributed Data Parallel (DDP) against Fully Sharded Data Parallel (FSDP) across 1-4 Tesla P100 GPUs.",
      "Achieved a 3.7x training speedup (51.5 to 13.8 minutes) scaling DDP from 1 to 4 GPUs, while quantifying a 1-2% generalization gap introduced by the resulting increase in effective batch size.",
      "Accelerated CPU-bound preprocessing by benchmarking Python multiprocessing, Dask, and Joblib, selecting a Pool-based approach that outperformed both alternatives by reducing scheduler overhead.",
    ],
    href: "https://github.com/GeorgeKuncheria/Histapathologic_Cancer_Detection_With_MultiGPU",
  },
  {
    name: "G_GPT — Agentic AI Chatbot",
    image: "/projects/g_gpt.png",
    period: "September 2026",
    stack: ["FastAPI", "LangGraph", "LangChain", "Gemini", "ChromaDB", "Docker"],
    bullets: [
      "Designed a tool-using conversational agent with LangGraph and LangChain over Google Gemini, orchestrating web search (Tavily), calculator, long-term memory, and RAG tools through a stateful graph with SQLite-backed checkpointing.",
      "Built a document-grounded RAG pipeline that ingests PDF, DOCX, TXT, MD, PY, and CSV uploads, chunking and embedding them into a per-conversation ChromaDB vector store for scoped retrieval.",
      "Shipped a FastAPI backend with server-sent event token streaming and a Jinja2 web UI, and containerized it with Docker for CI/CD deployment to AWS via GitHub Actions, ECR, and EC2.",
    ],
    href: "https://github.com/GeorgeKuncheria/G_GPT",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">
        Projects
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">
        Systems built to make sense of unstructured data.
      </h1>

      <div className="mt-16 space-y-20">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className={`grid grid-cols-1 items-center gap-8 border-t border-line pt-12 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-14 ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-graphite">
                {project.period}
              </p>
              <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                {project.name}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {project.bullets.map((b) => (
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

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[12px] text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.08em] text-signal-ink transition-colors hover:text-signal"
              >
                View on GitHub
                <svg
                  viewBox="0 0 12 12"
                  className="h-3 w-3"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9L9 3M9 3H4M9 3V8"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            {project.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <ProjectGraphic index={i} />
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
