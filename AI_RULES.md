# AI_RULES.md — Operational & Accuracy Rules for AI Sessions

## Rule 1: Strict Accuracy & Non-Fabrication (Mandatory)
1. **Never fabricate performance metrics:** Do not invent latency percentages, benchmark multipliers, or accuracy scores without verified evidence.
2. **Never fabricate user/client statistics:** Historical estimates (e.g., "~50 users" for Higher Ed Chatbot) must be explicitly qualified as historical estimates.
3. **Never claim production deployment without evidence:** Projects that are pre-production (such as HRMS Backend Platform) must be labeled as pre-production platforms.
4. **Never inflate official designations:** The official designation at Webosmotic Pvt. Ltd. is "Software Developer". Never alter it to Senior Developer or Technical Lead. Describe leadership within the contribution details.
5. **Never invent live demo or repo URLs:** Only link public repositories that exist under verified profiles (`https://github.com/Vimaljain0611`).

## Rule 2: Dual-Audience Isolation
1. **Main Portfolio (`/`, `/projects`, `/experience`):** Must stay focused on MERN, React, Node.js, TypeScript, Python/FastAPI, RAG, and backend architecture.
2. **Freelance Showcase (`/showcase/fl-9k2m7x`):** Must remain unlinked from Navbar, Footer, and public pages. Must be marked with `robots: { index: false, follow: false }` and excluded from `sitemap.xml` and `robots.txt`.
3. Do not include "Shopify" or "WordPress" in the main `profile.skills` list.

## Rule 3: Content-First Architecture
1. All editable data lives in typed files under `src/data/*.ts`.
2. Do not hardcode project descriptions or profile information directly inside UI components.
3. Keep project case studies technical, structured, and easy for engineering hiring managers to evaluate.

