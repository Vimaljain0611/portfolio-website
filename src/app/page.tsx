// src/app/page.tsx
// Motion (spec §2): each section wrapped in <RevealOnScroll> with staggered delays.
// RevealOnScroll is a client component, but it wraps server-rendered children —
// Next.js App Router handles this correctly: content is still SSR'd, only the
// animation wrapper runs client-side.
import type { Metadata } from "next";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { StatusLine } from "@/components/sections/StatusLine";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ContactForm } from "@/components/sections/ContactForm";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `${profile.role} based in ${profile.location}. ${profile.bio.split(".")[0]}.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero: no RevealOnScroll — it has its own .hero-enter CSS animation */}
      <StatusLine />

      {/* All sections below scroll-reveal: staggered 0.05s increments */}
      <RevealOnScroll delay={0}>
        <About />
      </RevealOnScroll>

      <RevealOnScroll delay={0.05}>
        <Skills />
      </RevealOnScroll>

      {/* ExperienceSection is already "use client" — RevealOnScroll composes fine */}
      <RevealOnScroll delay={0.05}>
        <ExperienceSection entries={experience} sectionLabel="section.03" />
      </RevealOnScroll>

      <RevealOnScroll delay={0.05}>
        <ProjectGrid projects={projects} featuredOnly={true} />
      </RevealOnScroll>

      <RevealOnScroll delay={0.05}>
        <ContactForm />
      </RevealOnScroll>
    </PublicLayout>
  );
}
