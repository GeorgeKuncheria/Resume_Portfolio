import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — George Chempumthara",
  description: "Get in touch with George Chempumthara.",
};

const channels = [
  {
    label: "Email",
    value: "georgekuncheria904@gmail.com",
    href: "mailto:georgekuncheria904@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/GeorgeKuncheria",
    href: "https://github.com/GeorgeKuncheria",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/georgekuncheria",
    href: "https://www.linkedin.com/in/georgekuncheria/",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">
        Contact
      </p>
      <h1 className="mt-3 max-w-xl font-display text-4xl text-ink sm:text-5xl">
        Let&apos;s talk.
      </h1>
      <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-graphite">
        Based in Boston, MA and open to conversations about AI engineering
        roles, collaborations, or interesting problems. Email is the fastest
        way to reach me.
      </p>

      <ul className="mt-14 divide-y divide-line border-y border-line">
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={
                channel.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-signal-soft"
            >
              <span className="flex items-center gap-4">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-signal transition-transform group-hover:scale-125"
                  aria-hidden="true"
                />
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-graphite">
                  {channel.label}
                </span>
              </span>
              <span className="flex items-center gap-3 font-display text-lg text-ink sm:text-xl">
                {channel.value}
                <svg
                  viewBox="0 0 12 12"
                  className="h-3.5 w-3.5 shrink-0 text-graphite transition-transform group-hover:translate-x-1 group-hover:text-signal"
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
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
