// src/data/experience.ts
// ─────────────────────────────────────────────────────────────────────────────
// Real Experience Data — Tech, Business, Events, and Volunteering.
// ─────────────────────────────────────────────────────────────────────────────

import type { Experience } from "@/types";

export const experience: Experience[] = [
  // ── Tech ────────────────────────────────────────────────────────────────────
  {
    category: "tech",
    role: "Software Developer / Engineer",
    org: "WebOsmotic Pvt. Ltd.",
    period: "Jun 2021 – Present",
    summary:
      "Architecting and delivering enterprise web applications and AI-driven platforms using React, Node.js, Express, MongoDB, and RAG.",
    details:
      "Hands-on full-stack development, system design, REST API architecture, real-time messaging, and LLM/RAG integration across healthcare, analytics, edtech, and enterprise scheduling products.",
  },
  {
    category: "tech",
    role: "Web Developer (Intern)",
    org: "Coreangle",
    period: "Dec 2020 – Jun 2021",
    summary:
      "Frontend web development, UI component building, and team collaboration.",
    details:
      "Contributed to client web applications focusing on problem solving, UI layouts, CSS, and component integration within agile project teams.",
  },

  // ── Business ────────────────────────────────────────────────────────────────
  {
    category: "business",
    role: "Founder & Hardware Specialist",
    org: "V.K. Tech",
    period: "2020–2023 (COVID Period)",
    summary:
      "Ran hardware venture dealing in CCTV installations, computer sales, repairs, and second-hand trading.",
    details:
      "Sourced, refurbished, and serviced desktops, laptops, and CCTV security systems during lockdown demand. Handled client installations, technical troubleshooting, sales, and logistics.",
  },
  {
    category: "business",
    role: "Retail & Growth Contributor",
    org: "Family Business (Shoe / Clothing / Bakery)",
    period: "Ongoing",
    summary:
      "Helped run day-to-day operations and introduced new ideas to scale family retail businesses.",
    details:
      "Assisted across three family retail operations (footwear, apparel, and bakery), managing inventory, customer service, and bringing fresh ideas for operational growth and scaling.",
  },

  // ── Events ──────────────────────────────────────────────────────────────────
  {
    category: "event",
    role: "College Event & Tech Fest Lead",
    org: "Mahavir Swami College / Student Body",
    period: "2018–2021",
    summary:
      "Led technical fest event organizing with a team of 20 volunteers, organized Freshers parties, Janmashtami celebrations, and 3–4 day trips.",
    details:
      "Organized and led technical fest events while managing a team of 20 student volunteers. Handled event logistics, budget management, vendor coordination, venue arrangements, and crowd management for campus celebrations and multi-day student trips.",
  },

  // ── Volunteer ───────────────────────────────────────────────────────────────
  {
    category: "volunteer",
    role: "Sergeant-at-Arms",
    org: "Rotaract",
    period: "Aug 2022 – Jul 2024",
    summary:
      "Managed meeting protocol, event logistics, and community social service initiatives.",
    details:
      "Maintained order and logistics during club assemblies and organized community outreach drives focused on social welfare.",
  },
  {
    category: "volunteer",
    role: "Volunteer",
    org: "Nature Club Surat",
    period: "Oct 2016 – May 2018",
    summary:
      "Engaged in environmental conservation, wildlife protection awareness, and animal welfare initiatives.",
  },
];
