"use client";
// src/components/sections/ProjectGrid.tsx
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/types";

interface ProjectGridProps {
  projects: Project[];
  /** If true, only show featured projects (for the home page teaser) */
  featuredOnly?: boolean;
}

export function ProjectGrid({ projects, featuredOnly = false }: ProjectGridProps) {
  const displayed = featuredOnly
    ? projects.filter((p) => p.featured)
    : projects;

  return (
    <section id="projects" className="py-12 sm:py-16 border-t border-ink-soft/40">
      <Container>
        <RevealOnScroll>
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            {/* Sticky Section header */}
            <div className="md:sticky md:top-24 self-start">
              <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
                Section.04
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight">
                Projects
              </h2>
              <p className="font-mono text-xs text-muted mt-3 mb-6">
                Featured Work &amp; Side Builds
              </p>
              <Link
                href="/projects"
                className="font-mono text-xs border border-paper/20 text-paper px-3.5 py-1.5 rounded hover:bg-ink-soft inline-flex items-center gap-1 transition-colors duration-200"
              >
                View All Projects →
              </Link>
            </div>

            {/* Card grid */}
            <div>
              <div className="grid sm:grid-cols-2 gap-5">
                {displayed.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
