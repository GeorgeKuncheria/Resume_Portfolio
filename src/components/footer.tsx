import { NodeMark } from "./node-mark";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="flex items-center gap-2 text-graphite">
          <NodeMark className="h-4 w-4" />
          <span className="font-mono text-[12px] tracking-[0.04em]">
            &copy; {year} George Chempumthara
          </span>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] tracking-[0.04em] text-graphite">
          <a
            href="mailto:georgekuncheria904@gmail.com"
            className="transition-colors hover:text-signal"
          >
            georgekuncheria904@gmail.com
          </a>
          <a
            href="https://github.com/GeorgeKuncheria"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/georgekuncheria/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
