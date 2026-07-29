"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NodeMark } from "./node-mark";

const links = [
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-5 sm:flex-nowrap sm:px-10">
        <Link href="/" className="group flex items-center gap-3">
          <NodeMark className="h-6 w-6 shrink-0 text-signal transition-transform group-hover:scale-110" />
          <span className="flex flex-col leading-none whitespace-nowrap">
            <span className="font-body text-[14px] font-semibold text-ink sm:text-[15px]">
              George Chempumthara
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
              AI Engineer
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-8">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="group relative flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-graphite transition-colors hover:text-ink"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    active ? "bg-signal" : "bg-line group-hover:bg-graphite"
                  }`}
                  aria-hidden="true"
                />
                <span className={active ? "text-ink" : ""}>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
