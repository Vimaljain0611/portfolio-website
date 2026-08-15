// src/types/index.ts
// Central content-model types. Adding content = appending to src/data/*.ts,
// never touching component code.

// ─── Projects ────────────────────────────────────────────────────────────────

/** v2: category for the filter bar on /projects */
export type ProjectCategory = "work" | "personal" | "vibe-coded";

export interface Project {
  /** URL-safe unique identifier, used as the [slug] route param */
  slug: string;
  /** Page/card title */
  title: string;
  /** Mono "log entry" label shown in the card header — e.g. "v1.0" or a short tag */
  tag: string;
  /** ISO month string, e.g. "2026-03" — displayed in mono font */
  date: string;
  /** One-sentence pitch shown in the card and project list */
  description: string;
  /** Full description shown on the /projects/[slug] detail page */
  longDescription?: string;
  /** Tech-stack labels rendered as Chips */
  stack: string[];
  /** URL to the live deployment (optional — omit if not deployed) */
  liveUrl?: string;
  /** URL to the GitHub repo (optional) */
  repoUrl?: string;
  /** Path relative to /public, e.g. "/images/projects/expense-tracker.png" */
  image?: string;
  /** If true, card gets a "featured" highlight treatment on the home page teaser */
  featured?: boolean;
  /** v2: drives the filter bar on /projects — "work" | "personal" | "vibe-coded" */
  category?: ProjectCategory;
}

// ─── Experience ───────────────────────────────────────────────────────────────

/** v2: one taxonomy covering all experience types — shown with a filter bar */
export type ExperienceCategory = "tech" | "business" | "event" | "volunteer";

export interface Experience {
  category: ExperienceCategory;
  /** Job title, role name, or position */
  role: string;
  /** Company, organisation, or context (e.g. "Self-employed") */
  org: string;
  /** Date range, e.g. "2021–2023" or "2024" */
  period: string;
  /** One line always shown — the pitch */
  summary: string;
  /** Optional extra detail, revealed on expand — fill in once you have real content */
  details?: string;
}

// ─── Freelance / Showcase (hidden route) ─────────────────────────────────────

/** v2: used by freelanceWork.ts — renamed from FreelanceItem for clarity */
export interface FreelanceWork {
  title: string;
  /** "Shopify" | "WordPress" | "Webflow" | etc. — shown as a badge */
  platform: string;
  description: string;
  /** URL to the live site — preferred non-optional for the showcase */
  liveUrl?: string;
  image?: string;
  year?: string;
}

/** Backward-compat alias — existing ShowcaseCard still imports FreelanceItem */
export type FreelanceItem = FreelanceWork;

/** v2: a single service offered by the freelance team */
export interface FreelanceService {
  name: string;
  description: string;
}

/** v2: a member of the freelance team shown in the Team intro grid */
export interface TeamMember {
  name: string;
  /** Shown under the name, e.g. "Shopify Developer", "Design" */
  role: string;
  /** Path relative to /public — shows initials fallback if absent */
  avatar?: string;
}

// ─── Profile ─────────────────────────────────────────────────────────────────

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
}

export interface Profile {
  name: string;
  role: string;
  status: string;
  location: string;
  /** Short 1-2 sentence pitch for the hero section */
  heroIntro?: string;
  /** Full multi-paragraph bio for the About section */
  bio: string;
  skills: string[];
  socials: SocialLinks;
  resumeUrl?: string;
  detailedResumeUrl?: string;
  shortResumeUrl?: string;
}
