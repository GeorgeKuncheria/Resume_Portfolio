import Image from "next/image";
import Link from "next/link";

const focusAreas = [
  "Multimodal ML",
  "RAG & Vector Search",
  "Graph-Structured Data",
  "Full-Stack Systems",
  "Cloud & MLOps",
];

const nodes = [
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-10">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-12 py-16 sm:py-24 md:grid-cols-[280px_1fr] md:gap-16">
        <div className="relative mx-auto w-56 shrink-0 md:mx-0 md:w-full">
          <div className="relative aspect-square overflow-hidden rounded-full border border-line bg-surface">
            <Image
              src="/profile.png"
              alt="Portrait of George Chempumthara"
              fill
              sizes="(min-width: 768px) 280px, 224px"
              className="object-cover grayscale"
              priority
            />
          </div>
        </div>

        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">
            AI Engineer — Boston, MA
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl md:text-6xl">
            Turning unstructured data into{" "}
            <em className="text-signal not-italic font-display italic">
              understanding.
            </em>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-graphite">
            I&apos;m George — an AI engineer and full-stack developer who
            builds systems that resolve meaning out of messy data: coreference
            engines, multimodal pipelines, and retrieval-augmented assistants,
            backed by the graph and vector infrastructure that lets them
            reason at scale. MS in Computer Engineering Systems, Northeastern
            University.
          </p>

          <div className="mt-10 flex flex-wrap items-center">
            {nodes.map((node, i) => (
              <div key={node.href} className="flex items-center">
                {i !== 0 && (
                  <span
                    className="mx-3 hidden h-px w-8 bg-line sm:block"
                    aria-hidden="true"
                  />
                )}
                <Link
                  href={node.href}
                  className="group flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-[13px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-signal hover:bg-signal-soft hover:text-signal-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal transition-transform group-hover:scale-125" />
                  {node.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="border-t border-line py-14">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-graphite">
          What I work on
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {focusAreas.map((area) => (
            <li
              key={area}
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-[13px] text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              {area}
            </li>
          ))}
        </ul>
      </section>

      {/* Currently */}
      <section className="border-t border-line py-14">
        <p className="max-w-2xl font-display text-xl italic leading-relaxed text-ink sm:text-2xl">
          Currently building multimodal NLU systems as an AI Engineer at{" "}
          <span className="text-signal not-italic">Research Net AI</span> — mapping document relationships into graph and vector
          databases for contextual search.
        </p>
      </section>
    </div>
  );
}
