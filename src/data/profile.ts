// src/data/profile.ts
// ─────────────────────────────────────────────────────────────────────────────
// Profile details, edit this file to update your bio, hero intro, skills, etc.
// ─────────────────────────────────────────────────────────────────────────────

import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Vimal Jain",
  role: "React • MERN • AI",
  // "open to work" | "employed" | "freelancing", drives the hero status line
  // "Open to Work" | "Employed" | "Freelancing", drives the hero status line
  status: "Open to Work",
  location: "Surat, India",
  heroIntro:
    "Full-Stack Developer crafting scalable web & AI-powered applications. I turn complex problems into clean, production-ready systems, from system design to shipped product.",
  bio: `Full-stack Software Developer with 5 years of experience architecting and delivering scalable web applications and enterprise solutions, with deep expertise across the MERN stack (React.js, Node.js, Express.js, MongoDB) and modern AI-driven systems. I combine strong hands-on engineering with system design thinking and end-to-end ownership, from requirement analysis to production support, to build software that's fast, maintainable, and genuinely useful.

What I bring:
• System Design & Architecture: Designing scalable, real-time architectures (Redis, Socket.io, BullMQ) and REST APIs built for performance and long-term maintainability, not just quick delivery.
• AI-Powered Engineering: Hands-on experience integrating LLMs, Retrieval-Augmented Generation (RAG), document processing pipelines, and AI-driven workflows into production applications, including AI chatbots and intelligent automation tools.
• Technical Leadership: Own feature planning, technical design discussions, and task estimation; mentor teammates and drive code reviews to keep quality high across the team.
• Problem Solving at Scale: Track record of diagnosing and resolving complex production issues, and optimizing application performance across the stack.
• Rapid Prototyping / "Vibe Coding": Comfortable moving fast from idea to working prototype using AI-assisted development, without losing sight of clean architecture underneath.
• Client-Facing & Cross-Functional Collaboration: Direct experience communicating with clients, translating requirements into technical solutions, and coordinating cross-functional teams to ship on time.
• Domain Breadth: Delivered production systems across Healthcare, Education, Analytics, Scheduling, and AI, enterprise reporting systems, scheduling platforms, document processing services, and browser-based productivity tools.

Currently exploring Software Developer / Full-Stack Developer roles where I can drive System Design, AI-powered application development, and technical leadership on challenging, high-impact products.`,
  skills: [
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Socket.io",
    "BullMQ",
    "REST APIs",
    "GraphQL",
    "Python",
    "RAG / LLMs",
    "Tailwind CSS",
    "Docker",
    "Git",
    "Vercel",
    "Shopify",
    "WordPress",
  ],
  socials: {
    github: "https://github.com/vimalj0611",
    linkedin: "https://in.linkedin.com/in/vimal-jain-dev/",
    email: "jvimal858@gmail.com",
    phone: "+91 7069484606",
    whatsapp: "https://wa.me/917069484606",
  },
  // Points to the tracked download route — counts every download in Firestore.
  // To skip tracking and serve the PDF directly, change to: "/resume.pdf"
  resumeUrl: "/api/resume/download",
};
