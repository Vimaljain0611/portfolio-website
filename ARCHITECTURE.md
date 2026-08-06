# ARCHITECTURE.md — Read this before writing any code

## Project
Personal CV/portfolio website. Two audiences, two routes:
1. Public job-facing portfolio (default site) — SEO-indexed, recruiter-friendly.
2. Hidden freelance showcase at `/showcase/fl-9k2m7x` — Shopify/WordPress client work.
   MUST stay unlinked, noindex, excluded from sitemap.xml. Never add a nav link to it.

## Stack
Next.js 14, App Router, TypeScript, Tailwind CSS. No database — all content lives
in typed files under `src/data/` (profile.ts, projects.ts, experience.ts, freelanceWork.ts,
freelanceServices.ts, freelanceTeam.ts). Deployed on Vercel.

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

## Filter bar convention (v2)
- Use `<FilterChips>` (src/components/ui/FilterChips.tsx) for ALL filterable lists.
- `FilterChips` is a `"use client"` component — wrap it in a client component, don't promote server pages to client for it.
- Pattern: server page → passes data as props → client component holds filter state → renders filtered subset.
- Example: `ProjectsPage` (server) → `FilterableProjectGrid` (client) → `FilterChips` + `ProjectCard` grid.
- The home page teaser (`ProjectGrid` with `featuredOnly`) stays a server component — NO filter, NO JS cost.

## Experience section convention (v2)
- All experience entries go in `src/data/experience.ts` as `Experience[]`.
- Categories: `"tech" | "business" | "event" | "volunteer"` — all in one list, never separate pages.
- One-line summary always visible; optional `details` field revealed via native `<details>/<summary>`.
- The eyebrow line ("Beyond tech — repair, retail...") is hardcoded in `ExperienceSection.tsx` — update it there if the framing changes.

## Hidden route rules (do not break these)
- No link to `/showcase/fl-9k2m7x` anywhere in Navbar, Footer, sitemap.ts, or metadata.
- `robots.ts` must `Disallow: /showcase`.
- `/showcase/**/layout.tsx` must set `metadata.robots = { index: false, follow: false }`.
- Visual branding under `/showcase` must not reuse the main site's header/logo/title.
- Showcase tone = client-facing. No "open to work" or recruiter language on any showcase page.

## Showcase data files (v2)
- `src/data/freelanceWork.ts` — `FreelanceWork[]` (type alias `FreelanceItem` kept for backward compat)
- `src/data/freelanceServices.ts` — `FreelanceService[]`
- `src/data/freelanceTeam.ts` — `TeamMember[]`
- Showcase page structure: Team → Services → Work/Demos → Inquiry CTA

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
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── public/
│   ├── images/{projects,freelance,team}/
│   ├── resume.pdf
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx                       # minimal root: html/body/fonts only
│   │   ├── page.tsx                         # home: StatusLine, About, Skills, Experience, Projects, Contact
│   │   ├── globals.css
│   │   ├── experience/page.tsx              # full-page filterable experience list
│   │   ├── projects/
│   │   │   ├── page.tsx                     # filterable project grid (work/personal/vibe-coded)
│   │   │   └── [slug]/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── sitemap.ts                       # excludes /showcase
│   │   ├── robots.ts                        # Disallows /showcase
│   │   └── showcase/
│   │       └── fl-9k2m7x/                  # ← rename slug before use
│   │           ├── layout.tsx              # noindex, separate branding
│   │           ├── page.tsx               # Team → Services → Work → CTA
│   │           └── components/
│   │               ├── TeamGrid.tsx
│   │               ├── ServicesGrid.tsx
│   │               └── WorkGrid.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Chip.tsx
│   │   │   └── FilterChips.tsx             # shared filter bar (client component)
│   │   ├── layout/
│   │   │   ├── Container.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── PublicLayout.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   ├── ExperienceSection.tsx       # client — filter state
│   │   │   ├── FilterableProjectGrid.tsx   # client — filter state, /projects page only
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGrid.tsx             # server — home teaser (featuredOnly)
│   │   │   ├── Skills.tsx
│   │   │   └── StatusLine.tsx
│   │   └── showcase/
│   │       └── ShowcaseCard.tsx
│   ├── lib/utils.ts
│   ├── data/
│   │   ├── experience.ts                   # Experience[] — all categories
│   │   ├── freelanceServices.ts            # FreelanceService[]
│   │   ├── freelanceTeam.ts                # TeamMember[]
│   │   ├── freelanceWork.ts                # FreelanceWork[] (FreelanceItem alias)
│   │   ├── profile.ts
│   │   └── projects.ts                     # Project[] — now has category field
│   └── types/index.ts
```
