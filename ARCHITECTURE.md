# ARCHITECTURE.md — Read this before writing any code

## Project
Personal CV/portfolio website. Two audiences, two routes:
1. Public job-facing portfolio (default site) — SEO-indexed, recruiter-friendly.
2. Hidden freelance showcase at `/showcase/fl-9k2m7x` — Shopify/WordPress client work.
   MUST stay unlinked, noindex, excluded from sitemap.xml. Never add a nav link to it.

## Stack
Next.js 14, App Router, TypeScript, Tailwind CSS. No database — all content lives
in typed files under `src/data/` (profile.ts, projects.ts, freelanceWork.ts).
Deployed on Vercel.

## Design system — "Build Log"
- Colors: `--ink #0F1417`, `--paper #F6F4EF`, `--signal #3DDC97`, `--muted #6C7680`
  (defined as CSS variables in globals.css, referenced via Tailwind config — never hardcode hex in components)
- Fonts: Fraunces (display/headers only), Inter (body), JetBrains Mono (tags, dates, status line, tech-stack chips)
- Hero = a live-feeling mono status line, not a centered "Hi I'm X" block
- Projects = log-entry style cards: mono tag/date + title + one-liner + stack chips
- No numbered 01/02/03 markers — projects aren't a sequence
- One deliberate hero load animation + subtle card hover-lift; nothing more.
  Respect `prefers-reduced-motion`.

## Conventions
- App Router only, no `pages/` directory.
- Components: PascalCase, one per file, in `src/components/{ui,layout,sections,showcase}`.
- Route folders: kebab-case.
- Tailwind utility classes only — no inline styles, no ad hoc hex values.
- Server Components by default; `"use client"` only where interactivity is required.
- All editable content goes in `src/data/*.ts` — never hardcode project/profile data in components.
- API logic in `src/app/api/*/route.ts` only.

## Hidden route rules (do not break these)
- No link to `/showcase/fl-9k2m7x` anywhere in Navbar, Footer, sitemap.ts, or metadata.
- `robots.ts` must `Disallow: /showcase`.
- `/showcase/**/layout.tsx` must set `metadata.robots = { index: false, follow: false }`.
- Visual branding under `/showcase` must not reuse the main site's header/logo/title.

## Before adding a new page or feature
1. Check this file for the relevant convention.
2. Reuse existing components in `src/components/ui` before creating new primitives.
3. New content = edit `src/data/*.ts`, not component code.
4. Update this file if you introduce a new convention.

## Folder structure

```
portfolio-site/
├── ARCHITECTURE.md
├── README.md
├── .env.example
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── public/
│   ├── images/{projects,freelance}/
│   ├── resume.pdf
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── about/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts                        # Disallows /showcase
│   │   └── showcase/
│   │       └── fl-9k2m7x/                   # ← rename this slug before use
│   │           ├── layout.tsx               # noindex, separate branding
│   │           └── page.tsx
│   ├── components/
│   │   ├── ui/                              # Button, Chip, Card primitives
│   │   ├── layout/                          # Navbar, Footer, Container
│   │   ├── sections/                        # Hero, StatusLine, Skills, ProjectGrid, ContactForm
│   │   └── showcase/                        # components used only in the hidden route
│   ├── lib/utils.ts
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── freelanceWork.ts
│   └── types/index.ts
```
