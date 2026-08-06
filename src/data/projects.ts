// src/data/projects.ts
// ─────────────────────────────────────────────────────────────────────────────
// Real Projects Data — Work, Personal, and AI-Driven / Vibe-Coded Systems.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from "@/types";

export const projects: Project[] = [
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
    title: "Althenia Healthcare Platform",
    tag: "Healthcare",
    date: "2024-08",
    category: "work",
    description:
      "Multi-application healthcare management system for patient care coordination, appointments, and document workflows.",
    longDescription: `Contributed to a suite of integrated healthcare web applications. 
Handled patient care coordination modules, medical document management workflows, appointment scheduling, and role-based access control.`,
    stack: ["React", "Node.js", "MongoDB", "Express", "Healthcare Workflows"],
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
