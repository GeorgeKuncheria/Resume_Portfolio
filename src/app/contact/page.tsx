import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact-channels";

export const metadata: Metadata = {
  title: "Contact — George Chempumthara",
  description: "Get in touch with George Chempumthara.",
};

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

      <ContactChannels />
    </div>
  );
}
