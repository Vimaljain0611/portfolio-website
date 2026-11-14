# DECISIONS.md — Architecture & Content Decision Records (ADR)

## ADR-01: Strict Separation of Recruiter Portfolio and Freelance Client Showcase
- **Context:** The candidate offers enterprise engineering capabilities to employers while previously delivering Shopify and WordPress client projects. Mixing e-commerce CMS client work with full-stack / AI engineering dilutes technical positioning.
- **Decision:** Maintain two isolated tracks:
  1. Primary recruiter-facing site (`/`, `/projects`, `/experience`) focusing on Node.js, MERN, Python/FastAPI, RAG, and system architecture.
  2. Hidden, unindexed client showcase (`/showcase/fl-9k2m7x`) targeting freelance clients.
  3. Remove "Shopify" and "WordPress" from `profile.skills` on the main engineering profile.
- **Status:** Accepted and enforced.

## ADR-02: Calibrated Metric & Accuracy Standard
- **Context:** Previous resume drafts discussed 10K+ concurrency benchmarks and ~50 users for conversational AI. Unsubstantiated claims can damage candidate credibility in senior technical interviews.
- **Decision:** Adopt an Uncertainty Register. Concurrency figures must be explicitly labeled as architectural design targets / benchmarks. Historical user counts must be labeled as historical estimates. No fabricated percentage improvements are permitted.
- **Status:** Accepted and enforced.

## ADR-03: Zero-Dependency Markdown Block Renderer for Case Studies
- **Context:** Detailed project case studies require architecture flow diagrams, technical callouts, and structured sections without adding heavy external markdown parsing dependencies.
- **Decision:** Implemented an optimized line/block parser in `src/app/projects/[slug]/page.tsx` that supports ASCII/code blocks (`pre/code`), blockquote callouts (`>`), subheadings (`###`, `####`), inline bold, and bullet points.
- **Status:** Accepted and enforced.

## ADR-04: Official Designation Integrity
- **Context:** Professional experience at Webosmotic Pvt. Ltd. (June 2021 – September 30, 2026) was officially designated as "Software Developer".
- **Decision:** Retain the official job title without artificial inflation to Senior Developer or Technical Lead, while thoroughly documenting leadership activities (guiding 4 interns, code reviews, architecture ownership, and client communication) within contribution details.
- **Status:** Accepted and enforced.

