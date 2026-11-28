// src/data/profile.ts
// ─────────────────────────────────────────────────────────────────────────────
// Profile details, edit this file to update your bio, hero intro, skills, etc.
// ─────────────────────────────────────────────────────────────────────────────

import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Vimal Jain",
  role: "Full-Stack • Node.js • AI Engineer",
  // "Open to Work" | "Employed" | "Freelancing", drives the hero status line
  status: "Open to Work",
  location: "Surat, Gujarat, India",
  heroIntro:
    "Full-Stack Software Engineer with 5+ years of experience building high-concurrency web applications, scalable Node.js backend architectures, and production AI/RAG systems.",
  bio: `Full-Stack Software Developer with 5+ years of experience architecting, delivering, and scaling web applications, backend services, and AI-enabled platforms. Hands-on engineering depth across the MERN stack (React.js, Node.js, Express.js, MongoDB), TypeScript, Python/FastAPI, and production RAG pipelines.

At Webosmotic Pvt. Ltd. (June 2021 – September 2026), progressed from Angular/D3.js data visualization into React full-stack and backend engineering, owning core services across Node.js, Express, MongoDB, Redis, and Socket.io. Implemented production RAG architectures combining schema-aware document chunking, VoyageAI embeddings, Pinecone vector search, metadata filtering, deduplication, Gemini response streaming, and Deepgram voice integration.

What I bring:
• Backend Architecture & System Design: Multi-tenant SaaS architectures, REST API design, JWT authentication, RBAC authorization matrices, Redis caching, worker queues (BullMQ/workerpool), and PM2 cluster management.
• End-to-End AI & RAG Engineering: Production RAG pipeline implementation over structured CSV and PDF documents, dense vector retrieval, retrieval tracing, context deduplication, and low-latency LLM streaming.
• Technical Leadership & Collaboration: Coordinated backend delivery across 4 interns with code reviews, task breakdown, and architectural guidance. Partnered directly with international clients to translate complex business workflows into reliable software specifications.
• Real-Time Systems: Architecting event-driven WebSocket and Socket.io pipelines for live presentation polling (Bubble), enterprise progress management (ProgressMaker), and company-isolated multi-tenant notifications.
• Domain Breadth: Shipped robust solutions across Healthcare Coordination (Althenia), Medical Scheduling (Iyuga), EdTech Conversational AI (Higher Education Pro), Enterprise Analytics (ProgressMaker), and Document Processing Microservices.

Seeking Full-Stack Developer, Backend Engineer, or AI/RAG Engineering roles to design and ship scalable, reliable, and high-impact products.`,
  skills: [
    "TypeScript",
    "Node.js",
    "Express.js",
    "React",
    "Next.js",
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "Redis",
    "Socket.io",
    "BullMQ",
    "Python",
    "FastAPI",
    "RAG / LLMs",
    "VoyageAI",
    "Pinecone",
    "Gemini API",
    "Deepgram",
    "AWS S3",
    "REST APIs",
    "GraphQL",
    "Angular",
    "D3.js",
    "Tailwind CSS",
    "Docker",
    "Git",
    "Puppeteer",
    "Vercel",
  ],
  socials: {
    github: "https://github.com/Vimaljain0611",
    linkedin: "https://www.linkedin.com/in/vimal-jain-dev/",
    email: "jvimal858@gmail.com",
    phone: "+91 7069484606",
    whatsapp: "https://wa.me/917069484606",
  },
  resumeUrl: "/resume.pdf",
};
