"use client";

import { useEffect, useState } from "react";

const channels = [
  {
    label: "Email",
    value: "georgekuncheria904@gmail.com",
    action: "copy" as const,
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

export function ContactChannels() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
  };

  return (
    <>
      <ul className="mt-14 divide-y divide-line border-y border-line">
        {channels.map((channel) => {
          const inner = (
            <>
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
                {channel.action === "copy" ? (
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3.5 w-3.5 shrink-0 text-graphite transition-colors group-hover:text-signal"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="4"
                      width="7"
                      height="7"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2C1.44772 1.5 1 1.94772 1 2.5V7C1 7.55228 1.44772 8 2 8H4"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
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
                )}
              </span>
            </>
          );

          return (
            <li key={channel.label}>
              {channel.action === "copy" ? (
                <button
                  type="button"
                  onClick={() => handleCopy(channel.value)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:bg-signal-soft"
                >
                  {inner}
                </button>
              ) : (
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-signal-soft"
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-6 transition-all duration-300 ${
          copied
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2.5 font-mono text-[12px] tracking-[0.02em] text-paper shadow-lg">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8.5L6.2 11.5L13 4.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Copied to clipboard!
        </div>
      </div>
    </>
  );
}
