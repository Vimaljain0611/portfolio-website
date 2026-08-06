// src/types/index.ts
// Central content-model types. Adding content = appending to src/data/*.ts,
// never touching component code.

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
  /** Full description shown on the /projects/[slug] detail page (markdown-safe plain text or JSX string) */
  longDescription?: string;
  /** Tech-stack labels rendered as Chips */
  stack: string[];
  /** URL to the live deployment (optional — omit if not deployed) */
  liveUrl?: string;
  /** URL to the GitHub repo (optional) */
  repoUrl?: string;
  /** Path relative to /public, e.g. "/images/projects/expense-tracker.png" */
  image?: string;
  /** If true, card gets a "featured" highlight treatment */
  featured?: boolean;
}

export interface FreelanceItem {
  /** Display title */
  title: string;
  /** "Shopify" | "WordPress" | "Webflow" | etc. — shown as a badge */
  platform: string;
  /** One or two sentence description of the work */
  description: string;
  /** URL to the live site (optional — some clients prefer no link) */
  liveUrl?: string;
  /** Path relative to /public */
  image?: string;
  /** Year or range, e.g. "2024" or "2023–2024" */
  year?: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export interface Profile {
  name: string;
  /** One-line role shown in meta tags and footer */
  role: string;
  /** Drives the hero status line: "open to work" | "employed" | "freelancing" */
  status: string;
  /** City/region shown in the status line */
  location: string;
  /** 2–3 sentence bio for the About section */
  bio: string;
  /** Flat list of skill labels rendered as Chips */
  skills: string[];
  socials: SocialLinks;
  /** Optional: path to downloadable resume PDF in /public */
  resumeUrl?: string;
}
