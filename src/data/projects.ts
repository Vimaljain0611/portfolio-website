// src/data/projects.ts
// ─────────────────────────────────────────────────────────────────────────────
// Real Projects Data — Work, Personal, and AI-Driven / Vibe-Coded Systems.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from "@/types";

export const projects: Project[] = [
  // ── Work: Enterprise & Full Stack ───────────────────────────────────────────
  {
    slug: "narad-io-hrms-backend",
    title: "HRMS Backend Platform",
    tag: "Enterprise SaaS",
    date: "2026-03",
    category: "work",
    featured: true,
    description:
      "Multi-tenant HR management backend platform for employee lifecycle, HR workflows, documents, tasks, and real-time collaboration.",
    longDescription: `### Problem Statement
The platform was engineered to centralize core enterprise HR operations that were previously fragmented across manual spreadsheets and disparate tools. It delivers a unified multi-tenant backend supporting employee lifecycle tracking, onboarding, attendance, leave requests, task boards, company document distribution, and real-time company announcements across employees, department managers, HR administrators, and tenant owners.

### Role & Engineering Leadership
• Served as Backend Architect and Technical Lead on the platform.
• Coordinated backend feature delivery across 4 interns, including task assignment, architecture planning, sprint tracking, and rigorous code reviews.
• Provided hands-on implementation across core domain services, authentication, and database schemas.

### System Architecture
The backend is a REST API-first Node.js and TypeScript application built with Express.js, structured into domain routers, service layers, Mongoose models, and security middleware. Multi-tenancy is enforced at the database level with company-scoped queries and tenant validation middleware to guarantee strict data isolation. Socket.io provides real-time event delivery through company-isolated namespaces, while AWS S3 handles secure document storage using pre-signed URLs.

\`\`\`
Client Requests (Web / Mobile)
  │
  ▼
Nginx Reverse Proxy / SSL Termination
  │
  ▼
Express.js REST API Layer (Node.js & TypeScript)
  ├── Security: Helmet, CORS, Rate Limiting
  ├── Authentication: JWT Access & Refresh Token Middleware
  └── Authorization: Multi-Tenant Tenant Guard & RBAC Middleware
  │
  ├── Domain Services Layer
  │     ├── Employee Lifecycle & Onboarding Workflows
  │     ├── Attendance & Leave Management
  │     ├── Task Management (Kanban Boards & Sprints)
  │     └── HR Services: Room Booking, Referrals, Announcements
  │
  ├── Persistence & Caching
  │     ├── MongoDB / Mongoose (Company-Isolated Schemas)
  │     └── Redis Cache (User Sessions & Fast State Lookup)
  │
  ├── Real-Time Layer: Socket.io (Company-Specific Namespaces)
  ├── Document Pipeline: AWS S3 with Expiring Signed URLs
  └── Background Engine: Workerpool & PM2 Master Cron Scheduling
\`\`\`

### Core Features & Modules
• Multi-Tenant Isolation: Complete tenant partitioning ensuring cross-company data leakage is impossible at both API and database layers.
• Authentication & RBAC: Secure JWT authentication with refresh token rotation and granular role-based permissions (Super Admin, Company Admin, HR Manager, Employee).
• Employee Lifecycle: End-to-end employee record management, department hierarchy, and digital onboarding document tracking.
• Leave & Attendance: Automated leave approval workflows, leave balance tracking, and attendance logs.
• Task Management Boards: Real-time Kanban task boards with status updates, assignments, and milestone tracking.
• Company Document Pipeline: Document uploads (PDF, Word, Excel) with AWS S3 encrypted storage and expiring signed URLs for private downloads.
• Real-Time Notification Pipeline: Instant task assignment alerts, company announcements, and status changes broadcast via Socket.io.

### Technical Challenges & Engineering Solutions
• Real-Time Multi-Tenancy: Implemented Socket.io company-based namespaces and connection-level JWT authentication to isolate real-time event broadcasts strictly within each tenant organization.
• PM2 Multi-Instance Cron Isolation: Prevented duplicate scheduled job execution across PM2 cluster instances by gating cron triggers strictly to instance ID 0 (\`process.env.pm_id === '0'\`), avoiding race conditions in email digests.
• Non-Blocking Document & Mail Generation: Offloaded CPU-heavy PDF generation and templated email assembly using \`workerpool\` worker threads, keeping the primary Node.js event loop unblocked.
• Unified Document Pipeline: Built automated S3 upload services with mime-type validation, size limits, and pre-signed temporary download URLs for employee sensitive records.

### Impact & Verification Status
> Status: Pre-production enterprise platform.
• Architecture validated for ~1,000 concurrent simulated users per server instance under load testing.
• Built and maintained 30+ domain services and REST API endpoints across core HR modules.
• Successfully led 4 junior developers through sprint delivery and code quality standards.`,
    stack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Redis",
      "Socket.io",
      "AWS S3",
      "JWT",
      "RBAC",
      "Workerpool",
      "PM2",
    ],
  },
  {
    slug: "higher-ed-ai-chatbot",
    title: "Higher Education Pro – AI Chatbot",
    tag: "EdTech AI / RAG",
    date: "2025-12",
    category: "work",
    featured: true,
    description:
      "End-to-end RAG-powered higher education conversational assistant with schema-aware chunking, vector retrieval, voice streaming, and WordPress embedding.",
    longDescription: `### Problem Statement
Higher education institutions manage vast, complex catalogs of unstructured and semi-structured training documents, including academic handbooks, curriculum roadmaps, admission PDFs, FAQ CSVs, and campus navigation guides. Prospective and enrolled students frequently struggle to find authoritative answers quickly. This solution delivers a domain-grounded conversational AI assistant capable of answering student inquiries accurately using institutional source materials with verified retrieval grounding.

### Role & Contributions
• Role: Full Stack Developer / AI Integration Engineer.
• Implemented core components of the end-to-end RAG pipeline for structured CSV and PDF documents.
• Built the interactive React chatbot user interface with real-time token streaming and voice controls.
• Integrated VoyageAI dense embeddings and Pinecone vector database with metadata filtering.
• Implemented retrieval tracing, context deduplication, and grounded Gemini LLM response assembly.
• Integrated Deepgram real-time Speech-to-Text (STT) and Text-to-Speech (TTS) for voice conversations.
• Configured secure cross-origin WordPress iframe embedding for university web pages.

### System Architecture & Responsibilities
The system enforces strict architectural separation of concerns across three primary tiers:
• React Frontend Tier: User chat interface, audio recording/playback controls, streaming token renderer, and conversation history view.
• Node.js Gateway Tier: Frontend integration layer handling session management, browser streaming coordination, and security boundary.
• Python / FastAPI AI Backend Tier: High-performance AI microservice orchestrating document ingestion, chunking, embedding generation, Pinecone vector querying, LLM prompt assembly with Gemini, and Deepgram voice integration.

\`\`\`
Knowledge Ingestion Pipeline:
Source Documents (PDF / CSV / FAQs / Academic Roadmaps)
  │
  ▼
Structural Parsing & Validation
  │
  ▼
Schema-Aware Document Chunking (spaCy NLP)
  │  ├── Preserves tabular column-row relationships in CSVs
  │  └── Semantic paragraph segmentation in academic PDFs
  │
  ▼
VoyageAI Dense Vector Embeddings Generation
  │
  ▼
Pinecone Vector Database (Indexed with Metadata Filters)

────────────────────────────────────────────────────────────

Query & Response Retrieval Pipeline:
User Query (Text or Voice Audio via Deepgram STT)
  │
  ▼
FastAPI AI Backend: Query Pre-processing & Embedding
  │
  ▼
Pinecone Similarity Search (Top-K Dense Vector Retrieval)
  │
  ▼
Metadata Filtering (Document Type, Category, Academic Year)
  │
  ▼
Context Deduplication & Semantic Re-ranking
  │
  ▼
Ranked Context Assembly + System Prompt
  │
  ▼
Google Gemini LLM (Grounded Context Completion)
  │
  ▼
Token Streaming Response (Server-Sent Events)
  │
  ├── Node.js Streaming Gateway
  │     │
  │     ▼
  │   React Chatbot UI (Markdown & Token Stream)
  │
  └── Deepgram TTS (Real-Time Audio Stream Synthesis)
\`\`\`

### Key Technical Innovations
• Schema-Aware Chunking: Standard naive fixed-size chunking destroys tabular semantics in CSV training files and academic requirement grids. Implemented schema-aware chunking that preserves row-header associations and document hierarchies, ensuring retrieved passages retain complete factual context.
• Metadata Filtering & Retrieval Tracing: Added structured metadata tagging (source department, document version, publication date, semester) allowing dynamic query-time filtering in Pinecone. Implemented retrieval tracing to log and inspect similarity scores and retrieved passage IDs.
• Context Deduplication: Ingesting overlapping documents can flood LLM context windows with redundant passages. Added semantic deduplication to prune repetitive chunks before passing context to Gemini, maximizing informative context within token limits.
• Low-Latency Token Streaming: Engineered Server-Sent Events (SSE) streaming from FastAPI through the Node.js layer to the React client, achieving immediate perceived response time for users.
• Multimodal Voice Integration: Connected Deepgram streaming STT for hands-free student queries and Deepgram TTS for natural voice playback of answers.
• WordPress Iframe Embedding: Packaged the React client as an embeddable widget with cross-domain postMessage synchronization for university portal WordPress installations.

### Impact & Verification
> Verification Status: Confirmed historical solution deployed and used by approximately 50 users during institutional evaluation.
• Successfully delivered verified, source-grounded answers without hallucinating non-institutional policies.
• Provided natural dual-mode (text and voice) interaction across desktop and mobile browsers.`,
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "RAG",
      "VoyageAI",
      "Pinecone",
      "Google Gemini",
      "Deepgram",
      "spaCy",
      "WordPress",
    ],
  },
  {
    slug: "pubble",
    title: "Pubble – Real-Time Collaboration Platform",
    tag: "Real-Time Collaboration",
    date: "2023-12",
    category: "work",
    featured: true,
    description:
      "Real-time audience engagement platform integrating interactive polling, live commentary, and synchronized presentation workflows with Google Slides and Microsoft PowerPoint.",
    longDescription: `### Problem Statement
Live presentations often suffer from one-way communication where presenters speak to passive audiences. Pubble was designed to transform presentations into interactive, two-way collaborative experiences by embedding real-time polling, live Q&A, audience commentary, and voting directly inside Google Slides and Microsoft PowerPoint workflows.

### System Architecture & Third-Party Integrations
The platform bridges presentation desktop and web runtimes with an event-driven real-time backend:
• Microsoft PowerPoint Add-in: Developed using Office.js to integrate within native PowerPoint desktop and web clients via task-pane apps.
• Google Slides Add-on: Developed using Google Apps Script and custom web dialogs embedded within Google Workspace presentations.
• Backend Layer: Event-driven Node.js and Socket.io server utilizing Redis for room-state caching, pub-sub broadcasting, and low-latency data access.

\`\`\`
Presenter (PowerPoint / Google Slides)         Audience Participants (Mobile / Web)
            │                                             │
            ▼                                             ▼
  Office.js / Apps Script UI                     React Mobile Web App
            │                                             │
            ├─────────────────────┬───────────────────────┤
                                  │
                                  ▼
                     WebSocket Gateway (Socket.io)
                                  │
                                  ▼
                     Node.js Event-Driven Backend
                                  ├── Connection Lifecycle & Room Management
                                  ├── Event Handlers (Polls, Votes, Comments)
                                  └── postMessage Slides Communication
                                  │
                                  ▼
                     Redis Cache & In-Memory Store
                     (Room States, Active Polls, Vote Counters)
\`\`\`

### Key Engineering Contributions
• Removed Google Slides Backend Dependency: Replaced an expensive server-side proxy polling architecture for Google Slides with an optimized client-side \`postMessage\` communication bridge between the embedded iframe and presentation runtime. This eliminated unnecessary round-trip latency and removed server infrastructure bottlenecks.
• 30% API Response Time Reduction: Benchmarked and optimized critical query paths using Redis in-memory caching for active room state, reducing measured backend response times by 30% under repeated poll data lookups.
• Slide-to-Navigation Synchronization: Diagnosed and resolved a critical legacy bug where switching presentation slides failed to update the active selection index in the left-hand slide navigator, restoring seamless two-way state synchronization.
• WebSocket Lifecycle Management: Implemented robust connection heartbeat handling, room reconnect logic, and event debouncing to handle mobile network drops during live auditorium presentations.
• Real-Time Polling & Voting Engine: Built live aggregate voting where audience submissions immediately recalculate totals in Redis and broadcast updated percentage metrics to presenter displays with sub-second visual refresh.

### Scalability & Benchmark Targets
> Architectural Target: Scalable event-driven architecture designed to support 10K+ concurrent audience connections across active rooms.
• Verified 30% API latency improvement achieved via Redis caching for presentation state endpoints.
• Successfully supported cross-platform presentations across Windows, macOS, and browser environments.`,
    stack: [
      "React",
      "Node.js",
      "Socket.io",
      "Redis",
      "Office.js",
      "Google Apps Script",
      "JavaScript",
      "WebSockets",
      "REST APIs",
    ],
  },
  {
    slug: "progress-maker",
    title: "ProgressMaker – Enterprise Management & Progress Tracking",
    tag: "Enterprise Analytics",
    date: "2025-04",
    category: "work",
    description:
      "Enterprise progress tracking and KPI management system with a reusable date/time engine, D3.js visualizations, and consolidated API architecture.",
    longDescription: `### Problem Statement
ProgressMaker is an enterprise-scale management and progress tracking platform deployed across organizations to monitor strategic objectives, KPI targets, execution elements, and performance measures across multiple organizational tiers. The platform required dynamic reporting intervals (daily, monthly, quarterly, yearly), complex fiscal-year alignments, and responsive visualization of high-density organizational metrics across large enterprise user bases.

### Role & Team Collaboration
• Role: Frontend Engineer (Angular).
• Collaborated within a cross-functional development team of approximately 12 engineers.
• Owned the architecture of reusable date/time engines, charting modules, and reporting interfaces.
• Partnered with backend engineering to refine API contracts and optimize network payload structures.

### System Architecture & Data Visualization
Built with Angular, TypeScript, and RxJS, the frontend leverages D3.js for custom mathematical chart visualizations and Syncfusion / PrimeNG enterprise component suites for hierarchical data grids and KPI trees.

\`\`\`
User Query (Interval / Date Range / Fiscal Year Selection)
  │
  ▼
Angular Reusable Date/Time Engine
  ├── Fiscal Year Calculations (Quarter Offsets, Custom Calendar Windows)
  └── Standard Intervals: Daily, Monthly, Quarterly, Yearly Date Math
  │
  ▼
Consolidated API Gateway Request
  └── 1 Unified Request replacing 6 legacy independent endpoint calls
  │
  ▼
RxJS Reactive Stream Pipelines
  ├── Data Normalization & Transformation
  └── Multi-Tier Metric Aggregation
  │
  ├── Syncfusion Tree-Grids (Execution Elements & Measure Hierarchies)
  ├── D3.js Interactive Analytics Charts (Trends & Performance Over Time)
  └── PrimeNG Dashboard Widgets (KPI Cards & Progress Gauges)
\`\`\`

### Key Engineering Contributions
• Reusable Date/Time & Reporting Engine: Built a centralized, reusable date/time engine capable of computing dynamic calendar intervals (daily, monthly, quarterly, yearly), custom date spans, and organizational fiscal-year calendars. This engine eliminated duplicate date-handling code across reporting widgets and guaranteed temporal consistency across all charts and export tables.
• API Request Consolidation: Worked directly with backend engineers to consolidate 6 individual API requests into 1 unified batch request for key reporting operations. This eliminated redundant HTTP handshakes, decreased frontend state synchronization overhead, and simplified UI loading states.
• D3.js & Syncfusion Visualization Integration: Designed and integrated custom D3.js chart components for performance trend lines alongside Syncfusion tree grids for multi-level KPI decomposition, enabling users to drill down from high-level objectives into specific execution measures.
• Frontend Architecture & Maintainability: Restructured legacy Angular modules into modular feature domains with strong TypeScript typing and RxJS observable pipelines, significantly improving code maintainability and developer onboarding across the 12-person team.

### Engineering Focus
> Positioning: Enterprise frontend architecture, reusable reporting systems, data visualization, API contract optimization, and scalable Angular engineering.`,
    stack: [
      "Angular",
      "TypeScript",
      "RxJS",
      "D3.js",
      "Syncfusion",
      "PrimeNG",
      "SCSS",
      "Bootstrap",
      "REST APIs",
    ],
  },
  {
    slug: "althenia",
    title: "Althenia – Healthcare Coordination & Patient Ecosystem",
    tag: "Frontend Tech Lead",
    date: "2026-04",
    category: "work",
    featured: true,
    description:
      "A multi-portal healthcare ecosystem connecting French doctors, independent nurses, and patients through structured digital care coordination workflows.",
    longDescription: `### Problem Statement
Althenia was built to digitize healthcare coordination in the French medical sector between prescribing doctors, independent home-care nurses (IDEL), and patients. The platform needed to support patient records, care requests and protocols, prescriptions, team management, delegation, scheduling, treatment evaluations, digital consent, and mobile field workflows while maintaining reliable integrations and healthcare-specific privacy requirements.

### System Architecture
The ecosystem is divided into independently maintained frontend applications aligned with distinct medical coordination workflows:
• Doctor Healthcare Platform: Desktop-oriented clinical portal for DPU patient records, PEC care protocols, digital prescriptions, team administration, site allocation, and medical delegations.
• IDEL Nurse Mobile Platform: Mobile-first Progressive Web App (PWA) designed for field nurses handling daily visit agendas, QR-code medical equipment scanning, and interactive wound-care/TENS protocols.
• Patient & Digital Signature Portal: Digital consent workflows and secure electronic signature collection.
• Backend Layer: Java REST API hosted on Google Cloud Platform (GCP) App Engine with JWT Bearer authentication and MySQL database.

\`\`\`
Doctor Portal (Desktop Vue 3)           IDEL Nurse Field App (Mobile PWA)
           │                                          │
           ├────────────────────┬─────────────────────┤
                                │
                                ▼
                     Pinia State & Domain Services
                                │
                                ▼
                     Axios HTTP Client Layer
                                │
                    ┌───────────┴───────────┐
                    ▼                       ▼
            Standard Request        Token Refresh Queue
                                    (isRefreshing Guard &
                                     failedQueue Promises)
                                │
                                ▼
                     Java REST API (GCP App Engine)
                                │
                                ▼
                     Healthcare MySQL Database
\`\`\`

### Key Technical Challenges & Solutions
• Monolithic Codebase Standardization: Restructured folder hierarchy, introduced typed domain-specific API services, reusable validation composables, cleaner component patterns, and removed obsolete legacy flows (deleting ~855 lines of outdated admin-console code).
• Concurrent Token Refresh Queue: Designed a custom Axios token-refresh queue using an \`isRefreshing\` boolean guard and a \`failedQueue\` Promise array. When a JWT access token expires during concurrent API requests, only the first request performs the token renewal while concurrent requests pause in the queue and retry automatically upon token acquisition.
• Backend Contract Standardization: Partnered directly with the backend Java team to standardize REST responses, normalize pagination payloads, and align data structures across both web and mobile clients.
• Mobile Field Reliability (PWA): Engineered offline-capable PWA capabilities with service workers, local caching, and camera-based QR-code scanning for medical devices in home-care settings.

### Key Contributions & Scale
• Took primary frontend technical ownership across Doctor, IDEL Nurse, and Patient modules.
• 4,000+ lines of direct code additions across major authentication, patient, and clinical protocol modules.
• Architected 37 Doctor platform routes and 34 IDEL mobile routes.
• Supported 7 distinct healthcare team roles with permission-scoped actions.
• Built client-side PDF generation (\`html2pdf.js\`) for medical prescriptions and clinical protocols.`,
    stack: [
      "Vue 3",
      "TypeScript",
      "Pinia",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "PWA",
      "Java",
      "GCP App Engine",
      "html2pdf.js",
      "Vitest",
    ],
  },
  {
    slug: "html-to-pdf-microservice",
    title: "HTML to PDF Generation Microservice",
    tag: "Microservice",
    date: "2024-05",
    category: "work",
    description:
      "Stateless Node.js microservice converting dynamic HTML, MathJax/LaTeX mathematical formulas, dynamic charts, and large documents into publication-grade PDFs.",
    longDescription: `### Problem Statement
Generating high-fidelity PDF reports containing dynamic SVG charts, tabular data, and complex mathematical notation (KaTeX / MathJax) in high-volume environments frequently destabilizes standard application servers due to headless browser memory leaks, zombie processes, and CPU spikes. This project delivered a dedicated, isolated, and scalable document-generation microservice engineered for high throughput and bulletproof process stability.

### System Architecture
The microservice is built on Node.js and Express.js, backed by headless Chromium controlled via Puppeteer. Asynchronous conversion jobs are managed through BullMQ queues running over Redis to isolate heavy document rendering from primary API response cycles. Finished PDF artifacts are automatically streamed to AWS S3 storage with expiring signed URLs returned to clients.

\`\`\`
Client Application (HTTP Request)
  │
  ▼
Express.js REST Microservice
  ├── Payload Validation & Security Sanitization
  └── Job Enqueueing
  │
  ▼
BullMQ Task Queue (Redis Backed)
  │
  ▼
Worker Process Pool
  │
  ├── Browser Instance Pool (Lifecycle Manager)
  │     │
  │     ▼
  │   Puppeteer / Headless Chromium
  │     ├── HTML/CSS Rendering
  │     ├── KaTeX / LaTeX Formula Evaluation
  │     ├── Chart & SVG Render Synchronization
  │     └── PDF Buffer Generation
  │
  ▼
AWS S3 Object Storage
  │
  ▼
Expiring Pre-Signed Download URL Response
\`\`\`

### Technical Challenges & Reliability Engineering
• Browser Process Leaks & Crashes: Addressed severe Chromium memory consumption and zombie process proliferation by building a strict browser lifecycle manager. Implemented browser instance recycling after a configured number of jobs, explicit process teardown hooks on errors, and health checks to detect hung pages.
• Mathematical Notation Rendering: Ensured KaTeX and MathJax formulas fully evaluate before triggering PDF rasterization by combining DOM readyState listeners with explicit formula render guards.
• Concurrency Throttling: Utilized BullMQ queue concurrency controls to prevent server exhaustion under sudden bursts of report-generation requests.
• Cloud Storage Streaming: Streamed generated PDF binary buffers directly to AWS S3 without writing temporary files to local disk, maximizing container statelessness and horizontal scalability.`,
    stack: [
      "Node.js",
      "Express.js",
      "Puppeteer",
      "Chromium",
      "BullMQ",
      "Redis",
      "AWS S3",
      "KaTeX",
      "LaTeX",
      "Docker",
    ],
  },
  {
    slug: "iyuga",
    title: "Iyuga – Healthcare Scheduling Platform",
    tag: "Healthcare / Data Viz",
    date: "2024-11",
    category: "work",
    description:
      "Healthcare scheduling platform featuring an interactive 24-hour drag-and-drop calendar and D3.js data visualizations.",
    longDescription: `### Problem Statement
Clinical environments require precision scheduling to avoid room conflicts, double-booking, and physician burnout. Iyuga was developed as a responsive scheduling platform for clinics and hospitals to manage physician appointments, operating room availability, and outpatient consultations across fine-grained time intervals.

### System Architecture & Visualization
Developed with React and D3.js, the system features a custom interactive 24-hour scheduler segmented into 15-minute intervals. The UI supports real-time appointment dragging, interval resizing, overlap prevention, and multi-physician day views.

\`\`\`
Physician & Room Schedule Data (REST API)
  │
  ▼
React State Management & Interval Engine
  │
  ├── 24-Hour Schedule Matrix (15-Minute Grid Subdivisions)
  ├── Drag-and-Drop Interaction Layer (HTML5 / SVG Coordinates)
  └── Collision Detection & Conflict Guard
  │
  ├── Visual Grid Renderer (Interactive SVG Appointments)
  └── D3.js Analytics Engine (Occupancy Trends & Peak Hours)
\`\`\`

### Key Engineering Contributions
• Interactive 24-Hour Calendar Grid: Engineered custom SVG-based scheduling components rendering 24-hour schedules in 15-minute blocks with responsive drag-and-drop appointment allocation.
• Dynamic Conflict Resolution: Implemented client-side collision detection algorithms that validate doctor availability, room capacity, and minimum buffer times before confirming schedule changes.
• D3.js Analytics Dashboards: Built interactive D3.js data visualizations illustrating patient volume trends, department utilization percentages, and peak clinic arrival hours.
• Responsive Performance: Handled hundreds of simultaneous schedule segments without UI lag through component memoization and virtualized day/week views.`,
    stack: [
      "React",
      "D3.js",
      "SVG",
      "JavaScript",
      "HTML5",
      "REST APIs",
      "Healthcare",
    ],
  },
  {
    slug: "therapy-game",
    title: "Therapy Game – IoT Rehabilitation Platform",
    tag: "IoT MedTech",
    date: "2023-06",
    category: "work",
    description:
      "Unity-based rehabilitation application integrating BLE-enabled EMG sensors to gamify physiotherapy and track muscle recovery.",
    longDescription: `### Problem Statement
Traditional physical therapy rehabilitation exercises are often repetitive and unengaging for patients recovering from neuromuscular injuries, leading to low adherence and unmonitored recovery progress. Therapy Game was created to gamify physical therapy by translating live neuromuscular contractions into real-time interactive gameplay.

### System Architecture & IoT Integration
Built in Unity with C#, the application connects to medical-grade Electromyography (EMG) muscle sensors over Bluetooth Low Energy (BLE). Micro-voltage muscle contractions are captured, calibrated, and mapped to game mechanics (such as flight elevation, obstacle avoidance, and target acquisition) in real time.

\`\`\`
Patient Muscle Contraction (EMG Sensors)
  │
  ▼
Bluetooth Low Energy (BLE) Wireless Stream
  │
  ▼
Unity C# Hardware Communication Layer
  ├── Signal Calibration & Noise Filtering
  └── Contraction Intensity Normalization
  │
  ├── Real-Time Game Mechanics Engine (Physics & Player Input)
  └── Recovery Analytics Module (Repetitions, Fatigue, Amplitude)
  │
  ▼
Patient Feedback Display & Clinician Telemetry Logs
\`\`\`

### Key Engineering Contributions
• BLE Sensor Communication: Implemented asynchronous Bluetooth Low Energy protocols to stream raw micro-volt sensor telemetry into the Unity runtime with minimal latency.
• Signal Filtering & Normalization: Developed mathematical smoothing and threshold calibration algorithms to distinguish voluntary muscle contractions from baseline electrical noise.
• Interactive Biofeedback: Designed engaging game levels that encourage specific muscle activation patterns while preventing over-exertion through automated fatigue detection.
• Telemetry & Progress Tracking: Recorded repetition counts, peak contraction amplitude, and endurance metrics for physical therapists to evaluate patient recovery trajectories.`,
    stack: [
      "Unity",
      "C#",
      "BLE Sensors",
      "EMG Hardware",
      "IoT",
      "Healthcare",
      "Data Analytics",
    ],
  },

  // ── Personal: Developer Tools & Extensions ─────────────────────────────────
  {
    slug: "leetcode-complexity-analyzer",
    title: "Complexity Analyzer for LeetCode",
    tag: "Chrome Extension • MV3",
    date: "2026-11",
    category: "personal",
    featured: true,
    repoUrl: "https://github.com/Vimaljain0611/code-complexity-add-on",
    description:
      "Manifest V3 Chrome extension analyzing Time & Space Complexity on LeetCode and NeetCode using static AST parsing and hybrid AI providers.",
    longDescription: `### Problem Statement
When practicing data structures and algorithms on platforms like LeetCode and NeetCode, developers often lack immediate, granular feedback on the asymptotic Time and Space Complexity (O(n), O(log n), O(n^2)) of their custom solutions. Existing tools either require manual copy-pasting, demand expensive paid API keys, or rely solely on LLMs that hallucinate complexity for subtle nested recursion or amortized operations.

### Architectural Overview & Data Flow
The extension is engineered under Chrome's strict Manifest V3 standard, cleanly decoupling DOM extraction, asynchronous background event routing, local AST parsing, and optional remote AI inference.

\`\`\`
LeetCode / NeetCode Active Tab
  │
  ▼ (DOM Content Script: content/leetcodeDetector.js)
Extract Code Snippet & Language (Monaco / CodeMirror Editor)
  │
  ▼ (chrome.runtime Message Passing)
Background Service Worker (background/serviceWorker.js)
  ├── Settings & Cache Lookup (chrome.storage.local)
  │
  ├── Mode A: Static Offline Analysis (chunks/acorn-*.js)
  │     ├── JavaScript / TypeScript: AST traversal & loop/recursion depth scoring
  │     └── Multi-Language Heuristics (Python, Java, C++, Go, Rust, Kotlin, Swift)
  │
  └── Mode B: Hybrid AI-Assisted Inference (Optional Provider Dispatch)
        ├── Google Gemini (gemini-1.5-flash default)
        ├── Local Ollama (http://localhost:11434 — zero cloud latency & total privacy)
        └── OpenAI / Groq / Anthropic (Fast cloud inference)
  │
  ▼ (chrome.runtime Response)
Extension Popup Interface (popup/popup.js & src/popup/index.html)
Render Complexity (O(Time), O(Space)) + Granular Step-by-Step Breakdown
\`\`\`

### Core Features & Capabilities
• Automatic Editor Detection: Content scripts listen on \`leetcode.com\`, \`leetcode.cn\`, and \`neetcode.io\`, automatically detecting editor language and extracting active code on demand.
• Zero-Config Offline AST Analysis: Ships with an offline Acorn AST parser for JavaScript/TypeScript, enabling instantaneous complexity analysis without requiring external API keys.
• Hybrid AI Provider Architecture: Pluggable AI engine supporting Google Gemini, OpenAI, Groq, Anthropic, and local Ollama instances for private offline inference.
• Multi-Language Coverage: Broad heuristic and AST parsing across 10 major programming languages (Python 3, JS, TS, Java, C++, C#, Go, Rust, Kotlin, Swift).
• Standalone Custom Code Tester: Built-in editor inside the popup allows analyzing arbitrary code snippets outside LeetCode.
• Persistent Preference Management: Seamless theme switching (auto/light/dark) and API configuration persisted via \`chrome.storage.local\`.

### Technical Challenges & Engineering Solutions
• Manifest V3 CSP & Dynamic Evaluation: Chrome Manifest V3 strictly prohibits \`eval()\` and string-to-code compilation. Solved by pre-bundling Acorn AST parsers into modular chunks and executing deterministic static AST node traversal.
• Non-Persistent Background Service Worker: Background workers in MV3 terminate when idle. Architected stateless message handlers paired with \`chrome.storage.local\` so active analysis state and provider credentials survive worker restarts.
• Multi-Platform DOM Extraction: LeetCode and NeetCode use dynamic SPA architectures and virtualized code editors (Monaco/CodeMirror). Built robust fallback selectors to reliably extract buffer text without breaking on DOM mutations.
• Privacy-First Local Inference: Integrated support for local Ollama endpoints (\`localhost:11434\`), allowing privacy-conscious engineers to run local open-source LLMs without leaking code to cloud APIs.

### Impact & Verification Status
• Production-ready Manifest V3 unpacked build in \`dist/\`.
• Verified functional across LeetCode, LeetCode CN, and NeetCode.
• Zero external dependencies required for base static analysis mode.`,
    stack: [
      "TypeScript",
      "JavaScript",
      "Chrome Extension MV3",
      "AST Analysis",
      "Acorn Parser",
      "Google Gemini API",
      "Ollama",
      "Groq",
      "OpenAI API",
      "Service Workers",
      "Tailwind CSS",
    ],
  },
  {
    slug: "bended-queen",
    title: "Bended Queen — Multiplayer Card Game",
    tag: "Real-Time Multiplayer",
    date: "2026-11",
    category: "personal",
    featured: true,
    repoUrl: "https://github.com/Vimaljain0611/banded-queen",
    description:
      "Production-ready, server-authoritative multiplayer trick-taking card game for 3–13 players built with React 18, Node.js, Socket.IO, and Redis.",
    longDescription: `### Problem Statement
Building a real-time multiplayer card game that scales dynamically from 3 to 13 players requires strict server-authoritative game state, resilient WebSocket reconnection handling, and deterministic deck/rule validation so clients cannot spoof cards or stall lobbies when connections drop.

### System Architecture & Data Flow
The project is architected as a decoupled monorepo with an event-driven React 18 frontend (\`hearts-game/\`) and a Node.js + Express + Socket.IO authoritative backend (\`hearts-game-server/\`).

\`\`\`
React 18 Client (Vite / React Router / Unified GameContext)
  │  ├── High-Frequency Memoized UI: Card, PlayerHand, ScoreBoard
  │  └── SocketService (Event-driven client + session persistence)
  │
  ▼ (Bidirectional WebSockets via Socket.IO)
Node.js + Express Authoritative Server (ESM)
  ├── Room & Matchmaking Handlers (Quick Match / Direct Room IDs)
  ├── Authoritative Game Engine
  │     ├── Dynamic 3–13 Player Dealing & Discarded-Card Tracking
  │     ├── Strict Rule Validator (Follow-suit, Turn Order, Possession)
  │     ├── Scoring Engine (Hearts, Queen of Spades, -5 Zero-Trick Bonus)
  │     └── Resiliency: 2-Min Reconnect Window & Bot Auto-Play Timeouts
  │
  ▼ (State Persistence Layer)
Redis Store (ioredis) ──▶ Automatic Zero-Config In-Memory Fallback
\`\`\`

### Core Features & Capabilities
• Dynamic 3–13 Player Scaling: Automatically adapts deck dealing and tracks discarded cards across any party size from 3 to 13 players.
• Quick Matchmaking & Private Lobbies: Supports random room matchmaking as well as direct Room ID invite codes.
• Multi-Round Lifecycle: Configurable round limits (3, 5, 7, 10 rounds) with intermediate round standings (\`RoundEndModal\`) and final winner podium (\`GameOverModal\`).
• Server-Authoritative Validation: Enforces follow-suit rules, turn order, card possession, and room boundaries strictly on the backend.
• Resilient Reconnection & Bot Fallback: Includes a 2-minute reconnect window with automatic session rejoin, plus bot auto-play when a player's turn times out.
• Performance Optimization: React memoization applied to high-frequency rendering components (\`Card\`, \`PlayerHand\`, \`ScoreBoard\`).

### Technical Challenges & Engineering Solutions
• Zero-Config State Persistence: Integrated \`ioredis\` for multi-instance Redis room state, paired with an automatic in-memory fallback so the server boots and runs cleanly in local or single-node environments without external Redis dependencies.
• Disconnection & Turn-Stall Prevention: Handled mid-round network drops using session persistence tokens and a 2-minute grace window, automatically triggering server-side bot moves on turn expiration to keep matches moving smoothly.
• Production Hardening & Automated Testing: Built a native Node.js test suite (\`node --test\`) covering deck generation, scoring edge cases, trick rules, and room lifecycle, alongside a \`/health\` endpoint and graceful shutdown handlers.

### Impact & Verification Status
• Automated test suite covering deck, scoring, rule validation, and game lifecycle.
• Verified across 3–13 player configurations with automated bot timeout recovery.`,
    stack: [
      "React 18",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Redis",
      "ioredis",
      "Vite",
      "React Router",
      "WebSockets",
      "Node Test Runner",
    ],
  },

  // ── Personal & AI-Driven / Vibe-Coded Systems ──────────────────────────────
  {
    slug: "pdf-summarization-platform",
    title: "PDF Summarization Platform",
    tag: "GenAI Platform",
    date: "2026-02",
    category: "personal",
    featured: true,
    description:
      "Distributed document processing platform handling up to 1,000 PDFs using hierarchical map-reduce AI summarization.",
    longDescription: `### Architecture Overview
A high-throughput distributed document processing platform designed to summarize large document collections at scale. Built with a Node.js and TypeScript Express backend paired with BullMQ, Redis, Socket.IO, MinIO S3-compatible object storage, and MongoDB.

### AI Processing Engine
AI summarization workloads are orchestrated via a Python FastAPI microservice utilizing local Ollama models (Llama 3 / Mistral) with hierarchical map-reduce chunking. Long documents are split into semantic chapters, summarized in parallel (Map phase), and synthesized into executive briefings (Reduce phase). Real-time progress is streamed to a Next.js dashboard over WebSockets.`,
    stack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "BullMQ",
      "Redis",
      "Socket.IO",
      "MinIO",
      "MongoDB",
      "FastAPI",
      "Ollama",
    ],
  },
  {
    slug: "stock-watchlist-alert-system",
    title: "AI-Assisted Swing Trading Watchlist & Alert Engine",
    tag: "FinTech AI",
    date: "2026-01",
    category: "personal",
    featured: true,
    description:
      "An automated, event-driven market monitoring engine that evaluates dynamic stock watchlists using multi-timeframe technical indicators and grounded LLM sentiment analysis to dispatch deduplicated, evidence-backed alerts via Telegram and real-time SSE streams.",
    longDescription: `### Problem Statement
Retail swing traders tracking dozens of equities struggle with cognitive fatigue, noisy price alerts, and disjointed analytical workflows. Traditional monitoring tools trigger brittle threshold alerts (e.g., crossing a static price or RSI level) without contextual awareness of broader market trends, multi-timeframe confirmation, or qualitative catalysts like high-impact earnings and regulatory announcements. Conversely, naive LLM integrations hallucinate market sentiment, breach external API rate ceilings, and spam users with redundant notifications during prolonged consolidations. Traders need an autonomous, resilient engine that continuously fuses quantitative technical indicators with grounded news sentiment, applying strict deduplication and stateful diffing to emit actionable, evidence-backed signals only when market conditions materially shift.

### System Architecture & Data Flow
The system adopts an asynchronous, queue-driven architecture powered by BullMQ and Redis, isolating market data ingestion, parallel signal computation, and alert distribution behind strict concurrency controls and circuit breakers.

\`\`\`
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                DYNAMIC SCHEDULER                                       │
│  MongoDB (WatchlistItem) ──▶ dynamicScheduler.ts ──▶ BullMQ Repeatable Jobs (analyze-*)│
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ Enqueues per-ticker tasks
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              REDIS / BULLMQ QUEUE LAYER                                │
│                     Queue: 'ticker-analysis' (Concurrency: 3)                          │
│        [Job: analyze-AAPL]        [Job: analyze-NVDA]        [Job: analyze-MSFT]       │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ Worker processes job (Market-Hours Guarded)
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             MARKET DATA INGESTION ENGINE                               │
│  FinnhubProvider ──▶ RateLimiter (Token-Bucket: 55 req/min, Serialized Mutex Lock)      │
│  Promise.all() Parallel Fetch: Quotes, Daily & 30m Candles, News, Earnings, Insider    │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ Raw Market & News Data
                    ┌────────────────────┴────────────────────┐
                    ▼                                         ▼
┌──────────────────────────────────────┐  ┌──────────────────────────────────────────────┐
│     TECHNICAL INDICATORS ENGINE      │  │          LLM SENTIMENT ANALYZER              │
│  • RSI (14) & Split-Window Divergence│  │  • Ollama (llama3.1) / Gemini / Groq / OpenAI│
│  • EMA 20 / 50 Crossover Detection   │  │  • Multi-Provider Circuit Breaker (3 fails)  │
│  • MACD (12, 26, 9) Histogram Trend  │  │  • Prompt Grounding: Strict Zod JSON Schema  │
│  • Volume Spike (>1.5x 20-day SMA)   │  │  • Materiality: High (1.4x), Med, Low (0.6x) │
│  • 52W High/Low & Rel. Strength SPY  │  │  • Graceful Fallback to Neutral Signal       │
└───────────────────┬──────────────────┘  └──────────────────────┬───────────────────────┘
                    │ TASignal                                   │ NewsSignal
                    └────────────────────┬───────────────────────┘
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                         SIGNAL BLENDING & SCORING (score.ts)                           │
│  • Composite Score (-1.0 to +1.0) = (TA × 0.55 + News × NewsWeight) / TotalWeight      │
│  • Multi-timeframe confirmation: Daily & 30m agree (×1.20 conf) / conflict (×0.80 conf) │
│  • Deterministic Rating: Strong Buy, Buy, Hold, Sell, Strong Sell                      │
│  • 48h Earnings Risk Override: Prepends warning reason & elevates news materiality     │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          DIFFING & DEDUPLICATION (diff.ts)                             │
│  Evaluates Current vs. Previous Snapshot (MongoDB):                                    │
│  • Rating Transitions (e.g., Hold ➔ Buy)                                               │
│  • Material News Announcements | Sentiment Swings (|Δ| > 0.35)                         │
│  • RSI Boundary Crossings (30 / 70) | Golden / Death EMA Crosses                       │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ Alert-worthy event detected
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                      ALERT LOGIC & IDEMPOTENCY GUARD (AlertLog)                        │
│  • Checks AlertLog: Rejects duplicate ratings within a 4-hour quiet window             │
│  • Verifies Confidence >= MIN_ALERT_CONFIDENCE threshold                               │
└───────────────────┬─────────────────────────────────────────┬──────────────────────────┘
                    │ Verified Alert                          │ Every Analysis Cycle
                    ▼                                         ▼
┌──────────────────────────────────────┐  ┌──────────────────────────────────────────────┐
│      TELEGRAM ALERT DISPATCHER       │  │        REAL-TIME STREAMING & STORAGE         │
│  • Telegram Bot API Webhook Dispatch │  │  • Server-Sent Events (SSE) Broadcast        │
│  • HTML-Formatted Payload:           │  │  • Persist Cycle Document (Snapshot Schema)  │
│    - Rating Emojis & Confidence %    │  │  • Automated Paper Trading & P&L Updates     │
│    - Human-Readable Evidence Bullets │  │  • Signal Accuracy Tracker (24h resolution)  │
│    - Dynamic Reason & Disclaimer     │  │  • Web Push (VAPID) User Notifications       │
└──────────────────────────────────────┘  └──────────────────────────────────────────────┘
\`\`\`

### Core Features & Capabilities
• Hybrid Quantitative & Qualitative Signal Scoring: Synthesizes 14-period RSI, 20/50 Exponential Moving Averages, MACD momentum, volume anomalies, 52-week price proximity, and relative strength vs. SPY with natural language sentiment scored by LLMs.
• Multi-Timeframe Convergence Validation: Compares daily trend signals with 30-minute intraday momentum. Symmetrical alignment scales confidence upwards by 20%, whereas timeframe conflict dampens confidence by 20%.
• Context-Aware RSI Divergence Detection: Applies a split-window lookback algorithm over 20 candles comparing price extrema to oscillator extrema, flagging momentum exhaustion and early reversal setups.
• Dynamic Watchlist Orchestration: Symbols can be injected, updated, or removed via REST APIs at runtime; BullMQ dynamic schedulers synchronize recurring jobs in Redis without application restarts.
• Calendar-Aware Risk Mitigation: Scans SEC and corporate earnings calendars to intercept upcoming releases within a 48-hour window, automatically prioritizing warnings in the output payload to prevent blind breakouts.
• Signal Tracking & Paper Trading: Automatically initiates paper trade records upon qualifying strong signals, tracking unrealized/realized P&L alongside an automated 24-hour signal accuracy resolver.
• Multi-Channel Real-Time Delivery: Dispatches HTML-formatted alerts to Telegram channels, pushes mobile notifications via Web Push (VAPID), and streams live snapshots to the React dashboard via Server-Sent Events (SSE).

### Technical Challenges & Engineering Solutions
• Preventing API Rate-Limit Throttling on Free Market Tiers: Finnhub caps free API consumption at 60 requests/minute. To avoid burst-induced 429 errors across concurrent BullMQ workers, the application implements a custom serialized token-bucket rate limiter with a mutex lock chain. Ingestion calls are metered to a conservative 55 requests/minute, complemented by an exponential backoff retry mechanism that fails fast on 4xx client errors to conserve token quota.
• Thundering-Herd Mitigation & Per-Ticker Concurrency: When syncing dozens of watchlist assets at boot or schedule refresh, firing simultaneous API and LLM calls risked saturating system sockets and LLM provider quotas. The dynamic scheduler introduces deterministic 4-second staggered delays between boot jobs, while BullMQ limits active worker concurrency to 3.
• Grounded LLM Sentiment Extraction & Deterministic Parsing: Zero-shot LLM evaluations frequently produce inconsistent conversational text or malformed markdown fences. The sentiment pipeline injects a strict system prompt demanding compact JSON, executes temperature-zero completions, extracts JSON tokens using regular expression boundaries, and enforces schema conformance via Zod.
• LLM Multi-Provider Circuit Breaker & Auto-Failover: To prevent pipeline paralysis during LLM downtime or token rate exhaustion, the provider layer employs a stateful circuit breaker. If a provider (e.g., local Ollama, Gemini, Groq, or OpenAI) encounters 3 consecutive failures, the breaker trips, automatically falling back down a prioritized provider chain with an automatic 5-minute cooldown recovery probe. If all LLM calls fail, the system defaults to a neutral news signal rather than aborting the technical analysis cycle.
• Alert Fatigue Prevention via Stateful Diffing & Idempotency Windows: To avoid bombarding users with repetitive notifications when an indicator hovers around a boundary, the engine compares current signals against previous MongoDB snapshots. Alerts require an active rating transition, a major sentiment swing (|Δ| > 0.35), or an EMA/RSI threshold breach. Furthermore, an idempotency check against \`AlertLog\` enforces a 4-hour quiet period on identical rating signals.

### Impact & Verification Status
• Test Suite Verification: Verified by a full suite of 29 unit tests across 5 test modules running on Vitest (executing in <500ms), covering scoring math, signal diffing, technical indicator accuracy, crypto key security, and concurrent token-bucket rate limiting without race conditions.
• Operational Efficiency: Successfully isolates compute-heavy operations inside background BullMQ workers, keeping the Express HTTP API lightweight and responsive with non-blocking SSE updates.
• Multi-Platform Deployment: Production-ready configuration supported by containerized Docker Compose services (MongoDB 7 and Redis) and PM2 cluster orchestration.`,
    stack: [
      "TypeScript",
      "Node.js",
      "BullMQ",
      "Redis",
      "MongoDB",
      "Mongoose",
      "Express",
      "technicalindicators",
      "Zod",
      "Pino",
      "Ollama",
      "@google/generative-ai",
      "OpenAI",
      "Finnhub API",
      "Telegram Bot API",
      "Server-Sent Events (SSE)",
      "Web Push (VAPID)",
      "Vitest",
      "React",
      "Vite",
      "Zustand",
      "TradingView Lightweight Charts",
    ],
  },
  {
    slug: "rag-linkedin-chatbot",
    title: "RAG LinkedIn & Article Chatbot",
    tag: "RAG / GenAI",
    date: "2025-12",
    category: "personal",
    featured: true,
    description:
      "Retrieval-Augmented Generation chatbot answering context-aware questions from scraped LinkedIn posts and technical articles.",
    longDescription: `### Architecture Overview
A full-stack RAG application built with React and Vite on the frontend and Node.js with Express on the backend. 

### RAG Pipeline
The platform ingests, parses, and embeds scraped LinkedIn technical articles and posts using VoyageAI embeddings into Pinecone vector storage. User queries are matched against the vector space with metadata filtering, formatted into grounded context prompts, and passed to Google Gemini 2.5 Flash for rapid, verified responses. Query histories and session states are stored in Neon Serverless Postgres.`,
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "Neon Postgres",
      "Pinecone",
      "VoyageAI",
      "Gemini API",
    ],
  },
  {
    slug: "mern-skill-system-antigravity",
    title: "MERN Autonomous Skill System",
    tag: "AI Agent Framework",
    date: "2025-11",
    category: "personal",
    featured: true,
    description:
      "Autonomous MERN development skill system designed for ingestion by AI agent environments with self-correction logic.",
    longDescription: `### Architecture Overview
A structured skill system and agent execution framework tailored for full-stack MERN application engineering. 

### Agentic Capabilities
Includes intent classification engines, automated task decomposition matrices, rigorous code quality gates, and iterative self-correction loops. Enables AI coding agents to autonomously scaffold database schemas, construct REST APIs, wire React state management, and verify test suites with minimal human intervention.`,
    stack: [
      "MERN Stack",
      "AI Agents",
      "TypeScript",
      "Node.js",
      "Prompt Engineering",
      "Self-Correction Engine",
    ],
  },
  {
    slug: "chat-with-documents",
    title: "Chat with Documents (RAG Assistant)",
    tag: "Vector Search",
    date: "2025-10",
    category: "personal",
    description:
      "AI-powered document assistant allowing users to upload PDFs and ask context-aware questions via vector search.",
    longDescription: `### Architecture Overview
A lightweight document query assistant built for rapid PDF analysis. Parses document uploads into semantic passages, computes dense vector embeddings, and executes vector similarity search to retrieve relevant source excerpts for grounded LLM answer completions.`,
    stack: [
      "React",
      "Node.js",
      "RAG",
      "Vector Search",
      "LLMs",
      "Express.js",
    ],
  },
  {
    slug: "ai-document-processing-platform",
    title: "AI Document Processing Platform",
    tag: "AI Pipeline",
    date: "2025-09",
    category: "personal",
    description:
      "Enterprise platform for document ingestion, structural parsing, embedding generation, and AI-powered search.",
    longDescription: `### Architecture Overview
An end-to-end document processing pipeline built to handle batch document ingestion. Extracts clean structural text from messy documents, executes automated metadata indexing, generates vector embeddings, and organizes files into vector databases for intelligent semantic search and question answering.`,
    stack: [
      "Node.js",
      "Python",
      "Vector DB",
      "LLMs",
      "Embeddings",
      "REST APIs",
    ],
  },
];
