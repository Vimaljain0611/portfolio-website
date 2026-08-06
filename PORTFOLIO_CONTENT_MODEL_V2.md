# Portfolio — Content Model v2 (Addendum)

Builds on `PORTFOLIO_FINAL.md`. Since v1 is already running in Antigravity, this is written as an **addendum you paste as a follow-up prompt**, not a full rebuild.

Yes — non-IT experience is worth showing, and it's good UX, not a distraction, *as long as it's clearly labeled* so a recruiter scanning for "can this person code" isn't confused about what they're looking at. The fix is one taxonomy with clear category tags, not separate confusing sections.

---

## 1. One `Experience` section, four filterable categories

Instead of a new page per experience type, use **one Experience section with a tag-filter bar** — fits the "Build Log" mono/tag aesthetic perfectly (reads like git branches or build labels), and keeps everything scannable/short by default.

```ts
// src/types/index.ts
export type ExperienceCategory = "tech" | "business" | "event" | "volunteer";

export interface Experience {
  category: ExperienceCategory;
  role: string;
  org: string;
  period: string;        // "2021–2023"
  summary: string;        // one line, always shown
  details?: string;       // optional, shown on expand — for later, once you have content
}
```

```ts
// src/data/experience.ts — example shape, fill real entries later
export const experience: Experience[] = [
  { category: "tech", role: "...", org: "...", period: "...", summary: "..." },
  { category: "business", role: "Computer Repair & Sales", org: "Self-employed", period: "2020–2021", summary: "Repaired, sold, and dealt in second-hand computers during COVID." },
  { category: "business", role: "...", org: "Shoe / Clothing / Bakery shop", period: "...", summary: "..." },
  { category: "event", role: "Event Coordinator", org: "College fest", period: "...", summary: "..." },
  { category: "volunteer", role: "...", org: "...", period: "...", summary: "..." },
];
```

**UI:** filter chips at the top — `[ All ]  [ Tech ]  [ Business ]  [ Events ]  [ Volunteer ]` — styled as mono tags matching the tech-stack chips already on your projects. Each entry is one short line by default (role · org · period · summary), expandable for the longer story once you have real content. This is what keeps it "short and categorized" — recruiters scanning for tech skim the Tech filter in two seconds; the business/event history is there for anyone curious, without diluting the top-line pitch.

**Label it honestly in the UI**, e.g. a small eyebrow above the section: *"Beyond tech — repair, retail, and event work that shaped how I work."* One sentence, sets context, prevents "wait is this a dev portfolio or not" confusion.

---

## 2. `Projects` section, three filterable categories

Same filter-chip pattern:

```ts
export type ProjectCategory = "work" | "personal" | "vibe-coded";

export interface Project {
  slug: string;
  category: ProjectCategory;
  title: string;
  tag: string;             // e.g. "v1.0" or the date
  date: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
}
```

Filter bar: `[ All ]  [ Work ]  [ Personal ]  [ Vibe-coded ]`. "Vibe-coded" is a real, honest label — don't disguise it as a normal project, that's more interesting to a recruiter than pretending otherwise, and it's an increasingly normal category to show.

---

## 3. Freelance showcase (hidden route) — team-framed, restructured

This is a genuinely different page, not just "more projects" — it needs its own small content model since it's pitching services to freelance clients, not skills to recruiters.

```ts
export interface FreelanceService {
  name: string;            // "Shopify Store Setup", "WordPress Custom Theme"
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;            // "Shopify Developer", "Design", etc.
  avatar?: string;
}

export interface FreelanceWork {
  title: string;
  platform: "Shopify" | "WordPress" | string;
  description: string;
  liveUrl: string;
  image?: string;
}
```

**Page structure for `/showcase/<slug>`:**
1. Team intro — short "who we are" line + `TeamMember[]` grid (portrait/avatar + name + role) — this is what makes it read as a team offering, not a solo side-hustle.
2. Services & Expertise — `FreelanceService[]` as a short grid (name + one-liner each).
3. Work / Demos — `FreelanceWork[]` grid with live links to actual client sites.
4. A simple inquiry CTA (mailto or a form) — separate from the main site's `/contact`.

Keep its visual identity distinct from the main site (different intro copy, no "open to work / job" language) — it's talking to clients, not recruiters.

---

## 4. Updated folder additions

```
src/
├── app/
│   ├── experience/page.tsx          # filterable Experience section
│   ├── projects/page.tsx            # add category filter bar to existing page
│   └── showcase/<slug>/
│       ├── page.tsx                 # Team → Services → Work → Inquiry
│       └── components/
│           ├── TeamGrid.tsx
│           ├── ServicesGrid.tsx
│           └── WorkGrid.tsx
├── components/
│   └── ui/
│       └── FilterChips.tsx          # shared tag-filter bar, used by Experience + Projects
├── data/
│   ├── experience.ts
│   ├── freelanceServices.ts
│   ├── freelanceTeam.ts
│   └── freelanceWork.ts             # already existed — description field added
└── types/index.ts                   # add Experience, ExperienceCategory, ProjectCategory,
                                       # FreelanceService, TeamMember types
```

---

## 5. Follow-up prompt to paste into Antigravity (continuing the same session)

```
Continuing the same project — keep the existing "Build Log" design tokens and
conventions from ARCHITECTURE.md. Add the following, updating ARCHITECTURE.md
to reflect these new conventions as you go:

1. Add an Experience section/page with a single filterable list (categories:
   tech, business, event, volunteer) using a shared FilterChips component
   (mono-tag style, matching the existing tech-stack chip styling). Each
   entry: role, org, period, one-line summary, optional expandable details.
   Add a one-line eyebrow above the section explaining the mix of categories.
   Source data from src/data/experience.ts (types in src/types/index.ts).

2. Add a category filter (work / personal / vibe-coded) to the existing
   Projects section/page, using the same FilterChips component.

3. Restructure the hidden /showcase/<slug> route into four parts, in order:
   Team intro (grid of team members: name, role, avatar), Services &
   Expertise (grid of service name + description), Work/Demos (grid of live
   client site links with platform tag Shopify/WordPress), and a simple
   inquiry CTA. Source from src/data/freelanceTeam.ts, freelanceServices.ts,
   freelanceWork.ts. Keep this page's tone client-facing, distinct from the
   main site's recruiter-facing copy.

4. Populate all new data files with clearly marked placeholder content —
   real content will be added later.

Keep everything short by default (one line per entry) with expand-for-more
where noted — don't let any section turn into a wall of text.
```

---

## Notes
- All the actual content (real experience entries, real projects, real services, team members) — bring it whenever you're ready; the categories and shapes above are built to drop straight in.
- If the business/events history grows into its own worthwhile story, a dedicated `/about` narrative page is a natural next add — not needed for v1 of this.
