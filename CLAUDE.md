# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server at http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint (flat config, `eslint.config.mjs`)

There is no test suite configured in this repo.

## Architecture

A static personal portfolio site built on the Next.js App Router (Next 16.2.12, React 19, TypeScript, Tailwind CSS v4). There is no backend, database, or API route — every page is a server component rendering hardcoded content.

- `src/app/` — route segments: `/` (home), `/resume`, `/projects`, `/contact`, plus `layout.tsx` (root shell: fonts, `<Navbar>`/`<Footer>`) and `globals.css` (design tokens).
- `src/components/` — `navbar.tsx` is the only client component (`usePathname` for active-link state); `footer.tsx`, `node-mark.tsx` (logo SVG), and `project-graphic.tsx` (generative node-graph SVG illustrations used on the projects page) are server components.
- Page content (resume entries, project descriptions, contact channels) lives as data arrays at the top of each page file — there's no CMS or data-fetching layer. To update copy, edit the arrays in `src/app/resume/page.tsx`, `src/app/projects/page.tsx`, `src/app/contact/page.tsx`, or `src/app/page.tsx`.
- `public/` holds assets the site actually serves (`profile.png`, `resume.pdf`). `_source_assets/` is gitignored and holds original/reference design files not used by the build.

### Design system

- Colors are CSS custom properties in `src/app/globals.css` (`--paper`, `--ink`, `--graphite`, `--line`, `--signal`, `--signal-soft`, `--signal-ink`), exposed to Tailwind via `@theme inline`. Use the matching utility classes (`bg-paper`, `text-signal`, `border-line`, ...) instead of hardcoding colors.
- Three font variables are registered in `src/app/layout.tsx` via `next/font/google` (Fraunces → `--font-display`, Work Sans → `--font-body`, IBM Plex Mono → `--font-mono`) and used as Tailwind's `font-display` / `font-body` / `font-mono`.
- Path alias `@/*` maps to `src/*` (`tsconfig.json`).
