# PROJECT_CONTENT_CHANGELOG.md — Portfolio Content Changes

## [2026-11-14] — Master Portfolio Verification & Content Upgrade

### 1. Professional Identity & Employment
- **Designation:** Standardized official title strictly to **Software Developer** (removed "/ Engineer" suffix; strictly avoided title inflation to Senior/Lead).
- **Employment Period:** Corrected Webosmotic Pvt. Ltd. timeline from `Jun 2021 – Present` to confirmed dates: **June 2021 – September 30, 2026**.
- **Location:** Standardized location string to **Surat, Gujarat, India**.
- **Professional Positioning:** Updated hero headline and role to **Full-Stack Software Engineer • Node.js • MERN • AI / GenAI**.
- **Bio Enhancement:** Refined bio in `src/data/profile.ts` to articulate 5+ years of cumulative experience, progression from Angular/D3.js visualization into React/Node.js/FastAPI full-stack architectures, technical leadership coordinating 4 interns, direct client communication, and production RAG implementations.

### 2. External Links & Integrations
- **GitHub Profile:** Corrected URL from `https://github.com/vimalj0611` to verified URL: **`https://github.com/Vimaljain0611`** across `profile.ts` and `contact/route.ts`.
- **LinkedIn Profile:** Standardized to canonical **`https://www.linkedin.com/in/vimal-jain-dev/`** across `profile.ts` and `contact/route.ts`.
- **Production Domain:** Configured default base URL to **`https://vimaljain.site`** in `sitemap.ts`, `robots.ts`, and `layout.tsx` metadata base.

### 4. ATS Resume Upgrade & Single Resume Unification
- **Resume Source:** Converted and deployed the latest ATS-friendly resume from `public/temp/Vimal_Jain_Full_Stack.docx` to `public/resume.pdf` (141 KB, clean typography, verified hyperlinks, ATS parsable).
- **Cleanup of Legacy Resumes & Temp Files:**
  - Removed `public/temp/` folder completely.
  - Deleted obsolete `public/short-resume.pdf` and `public/detailed-resume.pdf`.
  - Kept only the new ATS-friendly `public/resume.pdf`.
  - Cleaned up obsolete commented-out code and unused types across `Navbar.tsx`, `About.tsx`, `src/types/index.ts`, and `profile.ts`.
- **Single Download Action:** Unified under 1 single "Resume ↓" action linking to `/resume.pdf` with download attribute `Vimal_Jain_Resume.pdf`.

### 5. Curated Public Repositories Linked
- **Higher Education Pro AI Chatbot:** Linked `https://github.com/Vimaljain0611/Higher-Edu-Pro-Chatbot`.
- **HTML to PDF Generation Microservice:** Linked `https://github.com/Vimaljain0611/pdf-worker`.
- **ProgressMaker:** Linked `https://github.com/Vimaljain0611/syncfusion-task`.
- **Main Portfolio:** Sourced from `https://github.com/Vimaljain0611/portfolio-website`.

### 4. Technical Project Case Studies Upgraded
- **ProgressMaker (`slug: "progress-maker"`):**
  - Expanded from 2 sentences to a 6-section technical case study.
  - Added details on the reusable date/time engine supporting fiscal-year math and dynamic intervals (daily, monthly, quarterly, yearly).
  - Added documentation of D3.js and Syncfusion enterprise visualization components.
  - Detailed the consolidation of 6 independent API calls into 1 unified request to eliminate round-trip latency without unverified percentage claims.
- **Higher Education Pro – AI Chatbot (`slug: "higher-ed-ai-chatbot"`):**
  - Upgraded to full-tier case study with complete ASCII data flow diagram.
  - Documented schema-aware document chunking for structured CSV documents.
  - Articulated the VoyageAI embeddings + Pinecone vector retrieval + metadata filtering + context deduplication pipeline.
  - Clarified tier separation: React UI, Node.js streaming gateway, and Python/FastAPI AI microservice.
  - Documented Deepgram streaming STT & TTS voice integration and WordPress iframe embedding.
  - Calibrated user count: explicitly designated as approximately 50 users (historical estimate).
- **Pubble – Real-Time Collaboration Platform (`slug: "pubble"`):**
  - Documented PowerPoint Add-in (Office.js) and Google Slides Add-on (Google Apps Script).
  - Detailed the migration of Google Slides to a client-side `postMessage` architecture, eliminating backend server dependencies.
  - Highlighted Redis query caching yielding 30% API response time reduction in benchmarks.
  - Documented the 10K+ concurrency architectural design target.
  - Recorded the fix for legacy slide-to-left-navigation synchronization.
- **HRMS Backend Platform (`slug: "narad-io-hrms-backend"`):**
  - Standardized title to "HRMS Backend Platform" while maintaining backward-compatible slug.
  - Articulated multi-tenant company isolation, JWT auth with refresh token rotation, and RBAC middleware.
  - Documented coordination and code review workflows for 4 interns.
  - Detailed background worker processes: `workerpool` thread offloading for non-blocking PDF generation and PM2 cluster master-only cron execution.
  - Clearly verified pre-production status with zero fabricated production metrics.
- **HTML to PDF Microservice (`slug: "html-to-pdf-microservice"`):**
  - Detailed browser instance recycling, KaTeX/LaTeX rendering guards, BullMQ asynchronous queues, and S3 pre-signed URLs.
- **Iyuga & Therapy Game:**
  - Expanded technical summaries: Iyuga's 24-hour scheduler with 15-minute intervals and D3.js analytics; Therapy Game's BLE EMG sensor integration and biofeedback mechanics.

### 5. Markdown Rendering Enhancement
- Updated `src/app/projects/[slug]/page.tsx` with a custom block renderer:
  - Supports code and ASCII architecture diagrams in styled `<pre>` blocks (`text-signal/90` on dark background).
  - Supports blockquote callouts (`> `) with subtle signal borders.
  - Supports `### ` and `#### ` subheadings.
  - Supports bullet lists with custom green bullet indicators.
  - Preserves 100% of existing page structure and styling without external UI dependencies.

### 6. Recruiter vs Freelance Positioning
- Removed "Shopify" and "WordPress" from `profile.skills` on the main profile to prevent mispositioning.
- Confirmed that the hidden route `/showcase/fl-9k2m7x` remains completely unlinked, excluded from sitemap, and disallowed in robots.txt.
