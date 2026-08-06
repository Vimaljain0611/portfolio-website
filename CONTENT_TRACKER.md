# Portfolio — Content Tracker

> **Rule:** Update a data file → the site updates everywhere automatically. Never touch component code for content changes.
> **Dev server:** `npm run dev` at [http://localhost:3000](http://localhost:3000)

---

## How to use this list

1. Pick a section below when you have real content ready
2. Open the linked file, replace the placeholder fields
3. Tick the checkbox here
4. The site updates on save — no rebuild needed in dev, no component edits ever

---

## 🔴 Priority 1 — Profile (affects every page: Navbar, Footer, Hero, SEO meta)

**File:** [src/data/profile.ts](file:///d:/Vimal/poc/src/data/profile.ts)

| # | Field | Current placeholder | What to put |
|---|---|---|---|
| - [ ] | `name` | `"Vimal Dev"` | Your real full name |
| - [ ] | `role` | `"Full-Stack Developer"` | Your actual role title |
| - [ ] | `status` | `"open to work"` | `"open to work"` / `"employed"` / `"freelancing"` |
| - [ ] | `location` | `"Mumbai, India"` | Your actual city/region |
| - [ ] | `bio` | Generic placeholder bio | 2–3 sentences, your real story |
| - [ ] | `skills[]` | Generic tech stack | Your actual skills — add/remove items in the array |
| - [ ] | `socials.github` | `"https://github.com/yourusername"` | Your actual GitHub URL |
| - [ ] | `socials.linkedin` | `"https://linkedin.com/in/yourusername"` | Your actual LinkedIn URL |
| - [ ] | `socials.email` | `"you@example.com"` | Your actual email |
| - [ ] | `resumeUrl` | `"/resume.pdf"` | Drop your PDF into `public/resume.pdf` — path stays the same |

---

## 🟠 Priority 2 — Projects (visible on home page + /projects) — COMPLETED ✓

**File:** [src/data/projects.ts](file:///d:/Vimal/poc/src/data/projects.ts)

Populated with 13 real projects categorized across **Work**, **Personal**, and **Vibe-coded**:

- [x] **PDF Summarization Platform** (`slug: "pdf-summarization-platform"`) — Personal / GenAI
- [x] **Stock Watchlist & AI Alert System** (`slug: "stock-watchlist-alert-system"`) — Personal / FinTech AI
- [x] **RAG LinkedIn Chatbot** (`slug: "rag-linkedin-chatbot"`) — Personal / RAG
- [x] **MERN Skill System ("Antigravity")** (`slug: "mern-skill-system-antigravity"`) — Vibe-coded / AI Framework
- [x] **Chat with Documents (RAG Assistant)** (`slug: "chat-with-documents"`) — Personal / Vector Search
- [x] **AI Document Processing Platform** (`slug: "ai-document-processing-platform"`) — Personal / AI Pipeline
- [x] **Higher Education AI Chatbot** (`slug: "higher-ed-ai-chatbot"`) — Work / EdTech AI
- [x] **ProgressMaker** (`slug: "progress-maker"`) — Work / Enterprise Analytics
- [x] **Iyuga Healthcare Scheduling** (`slug: "iyuga"`) — Work / Healthcare Scheduling
- [x] **Althenia Healthcare Platform** (`slug: "althenia"`) — Work / Healthcare
- [x] **HTML to PDF Generation Microservice** (`slug: "html-to-pdf-microservice"`) — Work / Node Microservice
- [x] **Pubble Presentation Add-ins** (`slug: "pubble"`) — Work / Integrations
- [x] **Therapy Game (IoT Rehabilitation)** (`slug: "therapy-game"`) — Work / IoT MedTech

> **Adding a new real project:**
> ```ts
> {
>   slug: "your-project-slug",   // URL: /projects/your-project-slug
>   title: "Project Name",
>   tag: "v1.0",                 // shown in the card header
>   date: "2026-01",             // ISO month — used for sort order
>   category: "personal",        // "work" | "personal" | "vibe-coded"
>   description: "One sentence.",
>   longDescription: `Multi-paragraph detail shown on the detail page.`,
>   stack: ["Next.js", "TypeScript"],
>   liveUrl: "https://...",      // optional
>   repoUrl: "https://...",      // optional
>   image: "/images/projects/your-slug.png",  // optional
>   featured: true,              // optional — shows on home page teaser
> }
> ```

---

## 🟡 Priority 3 — Experience (visible on home page + /experience) — COMPLETED ✓

**File:** [src/data/experience.ts](file:///d:/Vimal/poc/src/data/experience.ts)

Populated with 7 real experience entries:

- [x] **Tech · Software Developer / Engineer** — WebOsmotic Pvt. Ltd. (`Jun 2021 – Present`)
- [x] **Tech · Web Developer (Intern)** — Coreangle (`Dec 2020 – Jun 2021`)
- [x] **Business · Founder & Hardware Specialist** — V.K. Tech (`2020–2021 COVID Period`)
- [x] **Business · Retail & Growth Contributor** — Family Business (`Ongoing`)
- [x] **Events · College Event & Trip Coordinator** — Mahavir Swami College (`2018–2021`)
- [x] **Volunteer · Sergeant-at-Arms** — Rotaract (`Aug 2022 – Jul 2024`)
- [x] **Volunteer · Volunteer** — Nature Club Surat (`Oct 2016 – May 2018`)

> **Entry shape:**
> ```ts
> {
>   category: "tech",             // "tech" | "business" | "event" | "volunteer"
>   role: "Job Title",
>   org: "Company / Context",
>   period: "2023–2025",
>   summary: "One sentence always shown.",
>   details: "Longer story shown on expand — optional.",  // optional
> }
> ```

---

## 🟢 Priority 4 — Showcase (hidden route only — /showcase/fl-9k2m7x)

> The showcase is for clients, not recruiters. Update this when you're ready to share the link.

### Team members
**File:** [src/data/freelanceTeam.ts](file:///d:/Vimal/poc/src/data/freelanceTeam.ts)

- [ ] Replace `"Vimal Dev"` with your real name (or keep it if that's your branding)
- [ ] Replace `"Collaborator Name"` with your actual collaborator's name + role
- [ ] Add avatar images to `public/images/team/` and uncomment the `avatar` field in each entry

### Services
**File:** [src/data/freelanceServices.ts](file:///d:/Vimal/poc/src/data/freelanceServices.ts)

- [ ] Review the 4 placeholder services — remove/edit any that don't match what you offer
- [ ] Add any additional services you provide

### Client work
**File:** [src/data/freelanceWork.ts](file:///d:/Vimal/poc/src/data/freelanceWork.ts)

- [ ] **Premium Apparel Store Redesign** — replace with real client name/description, add real `liveUrl`
- [ ] **Organic Food D2C Launch** — replace with real client, add `liveUrl` if client allows
- [ ] **Architecture Studio Website** — replace with real project, real `liveUrl`
- [ ] **Restaurant Chain Landing Pages** — replace with real project details

> For each item, also drop a screenshot at `public/images/freelance/<filename>.png` and update the `image` field.

> **Entry shape:**
> ```ts
> {
>   title: "Client Project Name",
>   platform: "Shopify",           // "Shopify" | "WordPress" | any string
>   description: "What you built and the outcome.",
>   liveUrl: "https://...",        // optional — if client allows linking
>   image: "/images/freelance/filename.png",  // optional
>   year: "2025",
> }
> ```

### Inquiry email
**File:** [src/app/showcase/fl-9k2m7x/page.tsx](file:///d:/Vimal/poc/src/app/showcase/fl-9k2m7x/page.tsx) — line ~95

- [ ] Replace `you@example.com` in the `mailto:` link with your real contact email

---

## 🔵 Priority 5 — Infrastructure (before going live)

- [ ] **Domain** — set `NEXT_PUBLIC_BASE_URL=https://yourdomain.com` in Vercel env vars (affects sitemap + SEO)
- [ ] **Showcase slug** — rename `src/app/showcase/fl-9k2m7x/` to a new random string before sharing the link publicly
- [ ] **Resume PDF** — drop your actual resume at `public/resume.pdf`
- [ ] **Favicon** — replace `public/favicon.ico` with your own
- [ ] **Contact form SMTP** — set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL` in Vercel env vars (see `.env.example`)
- [ ] **Deploy to Vercel** — push to GitHub, connect repo in Vercel dashboard

---

## Progress summary

| Section | Total items | Done |
|---|---|---|
| Profile | 10 fields | 0 |
| Projects | 4 entries | 0 |
| Experience | 6 entries | 0 |
| Showcase — Team | 3 items | 0 |
| Showcase — Services | 4 items | 0 |
| Showcase — Client Work | 4 entries | 0 |
| Infrastructure | 6 items | 0 |
| **Total** | **37** | **0** |
