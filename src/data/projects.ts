// src/data/projects.ts
// ─────────────────────────────────────────────────────────────────────────────
// Real Projects Data — Work, Personal, and AI-Driven / Vibe-Coded Systems.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "narad-io-hrms-backend",
    title: "Narad.io HRMS Backend",
    tag: "Enterprise HRMS",
    date: "2026-03",
    category: "work",
    description:
      "Multi-tenant HR management platform backend for employee lifecycle, HR workflows, documents, tasks, and real-time collaboration.",
    longDescription: `### Problem Statement
The system centralizes HR operations that were previously fragmented or manual, including employee management, onboarding, leave management, task tracking, documents, and notifications. It provides companies with a multi-tenant HR platform with role-based access and real-time updates for employees, managers, HR administrators, and company administrators.

### System Architecture
The backend is a REST API-first Node.js and Express.js application organized into domain-specific routers, services, models, and middleware. MongoDB with Mongoose stores company, user, employee, task, board, leave, and other HR domain data, with company-level filtering providing tenant isolation. JWT authentication and RBAC middleware control access, while Socket.io provides company-isolated real-time notifications and updates. AWS S3 handles document storage and signed URLs, while document processing, scheduled jobs, and worker processes handle background-oriented operations.

### Key Features
• Multi-tenant company isolation with company-scoped access control
• JWT authentication with secure token refresh and RBAC middleware
• End-to-end employee lifecycle management and onboarding workflows
• Leave, attendance, task, and project management boards
• Real-time notifications and activity updates via Socket.io
• AWS S3 document storage with signed URLs and PDF/Excel/Word document processing
• Scheduled email reminders and automated HR notifications (SendGrid / Nodemailer)
• HR services: referrals, feedback, room booking, company policies, and announcements

### Technical Challenges & Engineering Solutions
• Real-Time Multi-Tenancy: Used Socket.io with company-based namespaces and authentication middleware to isolate real-time communication between companies. Enabled real-time task updates, hiring alerts, and announcements without cross-company leaks.
• PM2 Cron Execution: Scheduled cron execution strictly on pm_id === 0 when deployed across multiple PM2 instances. Avoided duplicate scheduled jobs while laying groundwork for distributed locking.
• Non-Blocking Mail Generation: Offloaded heavy PDF/HTML mail template generation using workerpool to spawn separate worker processes, keeping main HTTP event loop responsive.
• Unified Document Pipeline: Integrated AWS S3 cloud storage alongside PDF, Excel, and Word parsing for secure document management and signed URL access.

### Engineering Impact & Key Metrics
• Handled ~1,000 concurrent users per server instance
• Built and maintained 30+ HR-related domain services & REST API endpoints

### Core Contributions
• Architected Node.js, TypeScript, and Express.js backend services and domain routes.
• Designed MongoDB/Mongoose schemas for multi-tenant HR models and access boundaries.
• Implemented JWT auth, role-based authorization (RBAC), and company tenant middleware.
• Built Socket.io real-time event pipeline and AWS S3 document processing service.
• Configured node-cron schedules and workerpool asynchronous background tasks.`,
    stack: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "AWS S3",
      "Google GenAI",
      "Mongoose",
      "JWT",
      "Workerpool",
      "PM2",
    ],
    featured: true,
  },
  {
    slug: "pdf-summarization-platform",
    title: "PDF Summarization Platform",
    tag: "GenAI Platform",
    date: "2026-02",
    category: "vibe-coded",
    description:
      "Distributed document processing platform handling up to 1,000 PDFs using hierarchical map-reduce AI summarization.",
    longDescription: `High-throughput PDF processing engine designed for large document workloads. 
Uses a Node.js/TypeScript Express backend paired with BullMQ, Redis, Socket.IO, MinIO object storage, and MongoDB. 
AI processing is offloaded to a Python FastAPI service running local Ollama LLM models with hierarchical map-reduce chunking. 
Frontend built with Next.js featuring real-time progress updates via WebSockets.`,
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "BullMQ",
      "Redis",
      "Socket.IO",
      "MinIO",
      "MongoDB",
      "FastAPI",
      "Ollama",
    ],
    featured: true,
  },
  {
    slug: "stock-watchlist-alert-system",
    title: "Stock Watchlist & AI Alert System",
    tag: "FinTech AI",
    date: "2026-01",
    category: "vibe-coded",
    description:
      "AI-driven stock tracker with per-ticker job processing, technical analysis, LLM sentiment scoring, and Telegram alerts.",
    longDescription: `Autonomous stock monitoring platform that tracks tickers using BullMQ background jobs. 
Performs technical indicator calculations alongside LLM-powered sentiment analysis (Ollama) on financial news feeds from Finnhub. 
Fires instant structured notifications and alert digests via Telegram Bot API.`,
    stack: [
      "Node.js",
      "TypeScript",
      "BullMQ",
      "MongoDB",
      "Redis",
      "Ollama",
      "Finnhub API",
      "Telegram API",
    ],
  },
  {
    slug: "rag-linkedin-chatbot",
    title: "RAG LinkedIn & Article Chatbot",
    tag: "RAG / GenAI",
    date: "2025-12",
    category: "vibe-coded",
    description:
      "Retrieval-Augmented Generation chatbot answering context-aware questions from scraped LinkedIn posts and technical articles.",
    longDescription: `Full-stack RAG application built with React/Vite on the frontend and Node/Express on the backend. 
Ingests, parses, and embeds scraped LinkedIn posts and technical articles using Voyage AI embeddings into Pinecone vector storage. 
Uses Neon Postgres for user query history and Google Gemini 2.5 Flash for high-speed, grounded conversational answers.`,
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Neon Postgres",
      "Pinecone",
      "Voyage AI",
      "Gemini API",
    ],
    featured: true,
  },
  {
    slug: "mern-skill-system-antigravity",
    title: "MERN Autonomous Skill System",
    tag: "AI Agent Framework",
    date: "2025-11",
    category: "vibe-coded",
    description:
      "Autonomous MERN development skill system (v1 & v2) designed for ingestion by AI agent environments with self-correction logic.",
    longDescription: `Architected a structured skill system and agent execution workflow for full-stack MERN development. 
Includes intent classification engines, automated task decomposition, code quality gates, and self-correction loops 
that enable AI coding assistants to scaffold, build, and debug production MERN applications autonomously.`,
    stack: [
      "MERN Stack",
      "AI Agents",
      "TypeScript",
      "Node.js",
      "Self-Correction Engine",
    ],
    featured: true,
  },
  {
    slug: "chat-with-documents",
    title: "Chat with Documents (RAG Assistant)",
    tag: "Vector Search",
    date: "2025-10",
    category: "vibe-coded",
    description:
      "AI-powered document assistant allowing users to upload PDFs and ask context-aware questions via vector search.",
    longDescription: `Document assistant for rapid document querying. Parses PDF uploads into semantic chunks, 
generates dense vector embeddings, and performs similarity search to retrieve relevant source passages for context-grounded LLM completions.`,
    stack: ["React", "Node.js", "RAG", "Vector Search", "LLMs", "Express"],
  },
  {
    slug: "ai-document-processing-platform",
    title: "AI Document Processing Platform",
    tag: "AI Pipeline",
    date: "2025-09",
    category: "vibe-coded",
    description:
      "Enterprise platform for document ingestion, structural parsing, embedding generation, and AI-powered search.",
    longDescription: `End-to-end document processing pipeline handling high-volume document ingestion. 
Extracts structured metadata, runs automated text parsing and vector embeddings generation, and indexes content into vector databases for intelligent semantic search.`,
    stack: ["Node.js", "Python", "Vector DB", "LLMs", "Embeddings", "REST"],
  },
  {
    slug: "higher-ed-ai-chatbot",
    title: "Higher Education AI Chatbot",
    tag: "EdTech AI",
    date: "2025-07",
    category: "work",
    description:
      "AI-powered conversational chatbot supporting text and voice interactions for higher education platforms.",
    longDescription: `Engineered an enterprise AI assistant for university platforms supporting both text and real-time voice interactions. 
Integrated RAG workflows over academic handbooks and course catalogues with LLM APIs to deliver instant, accurate student support.`,
    stack: ["React", "Node.js", "RAG", "LLMs", "Voice AI", "EdTech"],
    featured: true,
  },
  {
    slug: "progress-maker",
    title: "ProgressMaker",
    tag: "Enterprise KPI",
    date: "2025-04",
    category: "work",
    description:
      "Enterprise performance management platform for KPI tracking, analytics, interactive dashboards, and automated reporting.",
    longDescription: `Architected reusable D3.js visualization modules and custom reporting components within an Angular enterprise application. 
Delivered real-time executive KPI dashboards, historical trend reporting, and configurable analytics widgets.`,
    stack: ["Angular", "D3.js", "TypeScript", "REST APIs", "Analytics"],
  },
  {
    slug: "iyuga",
    title: "Iyuga Healthcare Scheduling",
    tag: "Healthcare",
    date: "2024-11",
    category: "work",
    description:
      "Healthcare scheduling platform featuring an interactive 24-hour drag-and-drop calendar and D3.js data visualizations.",
    longDescription: `Developed a high-concurrency patient scheduling system built with React. 
Featured a custom 24-hour drag-and-drop calendar grid for doctor appointment allocation, conflict resolution, and D3.js patient volume analytics.`,
    stack: ["React", "D3.js", "JavaScript", "REST APIs", "Healthcare"],
  },
  {
    slug: "althenia",
    title: "Althenia Healthcare Coordination & Patient Ecosystem",
    tag: "Frontend Tech Lead",
    date: "2026-04",
    category: "work",
    featured: true,
    description:
      "A multi-portal healthcare ecosystem connecting French doctors, independent nurses, and patients through structured digital care coordination workflows.",
    longDescription: `### Problem Statement
Althenia was built to digitize healthcare coordination in the French medical sector between prescribing doctors, independent home-care nurses (IDEL), and patients. The platform needed to support patient records, care requests and protocols, prescriptions, team management, delegation, scheduling, treatment evaluations, digital consent, and mobile field workflows while maintaining reliable integrations and healthcare-specific privacy requirements.

### System Architecture
The ecosystem was divided into independently maintained frontend applications/repositories aligned with distinct healthcare workflows, including the Doctor platform, IDEL nurse platform, Patient portal, and digital signature functionality. The Doctor experience focused on desktop-oriented workflows (DPU patient records, PEC care protocols, digital prescriptions, teams, sites, delegation), while the IDEL application was designed as a mobile-first PWA for field nurses. Built using Vue 3, TypeScript, Pinia, Vue Router, and centralized Axios services, communicating with a Java REST backend with JWT authentication and automatic token refresh.

### Key Features
• Doctor healthcare portal for patient, care protocol, prescription, team, site, and delegation management
• DPU (Dossier Patient Unique) patient creation, search, lookup, update, and medical record workflows
• PEC (Prise En Charge) care protocol creation, clinical follow-up, evaluation, equipment/program selection, and consent upload
• Digital prescription generation and client-side PDF rendering (html2pdf.js)
• Healthcare team and member management with 7 role types and permission-based actions
• Specialized patient workflows for neurostimulation, wound care, urology, fecal disorders, and stoma care
• Mobile-first nurse agenda, home-visit planning, and interactive TENS/wound-care field protocols
• PWA installation, onboarding experience, and QR-code medical equipment scanning
• JWT login, password reset, session synchronization, route guards, and automatic token refresh queue
• GDPR-aware patient identity masking and RPPS / NIR validation workflows

### Technical Challenges & Engineering Solutions
• Monolithic Codebase Standardization: Restructured folder hierarchy, introduced typed domain-specific API services, reusable validation utilities, cleaner component patterns, and removed obsolete flows/fields (removing ~855 lines of legacy AdminConsole/AdminInvite code).
• Backend Contract Standardization: Worked directly with backend developer to review API behavior, refine REST API contracts, standardize response structures and authentication formats, and improve frontend/backend data mapping.
• Concurrent Token Refresh Queue: Designed a custom Axios token-refresh queue using an isRefreshing guard and failedQueue Promise pattern so only the first request performs token refresh while concurrent failed requests wait and retry.
• Iterative Client-Driven UI Refinement: Led iterative refinement of UI workflows, forms, API calls, rendering logic, data mapping, and validation based on direct client feedback and operational requirements.

### Key Contributions & Tech Leadership
• Took primary frontend technical ownership in a small cross-functional team (1 frontend engineer, 1 backend developer, and a technically involved client).
• Established consistent frontend engineering standards across an initially unstructured codebase (folder structure, service organization, reusable utilities, typed models, component patterns).
• Refactored monolithic API file into modular typed domain services (authentication, patient, PEC, team, member, delegation, site services).
• Designed and implemented JWT authentication architecture, Bearer token handling, route guards, and concurrent token refresh queue.
• Built DPU patient management, team/member management, and helped transition frontend from global admin-console to decentralized site/team management.
• Created reusable form-validation composables for email, French phone numbers, password strength, NIR, and business validation rules.
• Implemented route-level lazy loading (37 Doctor routes, 34 IDEL routes) and debounced searches to optimize API loading and rendering efficiency.
• Implemented digital prescription UI, client-side PDF generation, IDEL PWA onboarding, and QR-code medical equipment scanning.

### Scale & Key Metrics
• 4,000+ lines of direct code additions across major authentication, patient, team, and API-service work
• 855+ lines of obsolete legacy code refactored and removed
• 330+ line monolithic API file refactored into modular domain services
• 37 Doctor platform routes & 34 IDEL mobile routes architected
• 7 healthcare team roles supported
• 3,600s JWT access-token lifetime & 10,000ms HTTP timeout configured`,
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
      "High-performance Node.js microservice for secure HTML-to-PDF conversion with support for math equations and large documents.",
    longDescription: `Built a scalable, secure Node.js document conversion service capable of rendering complex HTML, 
KaTeX/MathJax mathematical equations, dynamic charts, and high-resolution images into PDF reports at high throughput.`,
    stack: ["Node.js", "Express", "Puppeteer", "LaTeX", "Microservices"],
  },
  {
    slug: "pubble",
    title: "Pubble Presentation Add-ins",
    tag: "Integrations",
    date: "2023-12",
    category: "work",
    description:
      "Live audience engagement platform integrating real-time polling with Google Slides and Microsoft PowerPoint.",
    longDescription: `Built cross-platform add-ins for Google Slides and Microsoft PowerPoint. 
Enabled real-time slide synchronization, live Q&A, and interactive audience polling during live presentations via WebSockets.`,
    stack: [
      "JavaScript",
      "Google Slides API",
      "PowerPoint Add-ins",
      "WebSockets",
      "Node.js",
    ],
  },
  {
    slug: "therapy-game",
    title: "Therapy Game (IoT Rehabilitation)",
    tag: "IoT MedTech",
    date: "2023-06",
    category: "work",
    description:
      "Unity-based rehabilitation application integrating BLE-enabled EMG sensors to gamify physiotherapy and track muscle recovery.",
    longDescription: `Developed a gamified physical therapy application in Unity (C#). 
Interfaced via Bluetooth Low Energy (BLE) with electromyography (EMG) muscle sensors to translate patient physical movements into real-time game inputs and recovery analytics.`,
    stack: ["Unity", "C#", "BLE Sensors", "IoT", "Healthcare"],
  },
];
