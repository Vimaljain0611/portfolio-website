// src/components/sections/ProjectGrid.tsx
import Link from "next/link";
import { Container } from "@/components/layout/Container";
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
    <section id="projects" className="py-20 border-t border-ink-soft/40">
      <Container>
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
              section.04
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold">
              Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-mono text-xs text-muted hover:text-paper transition-colors duration-200 hidden sm:block"
          >
            view all →
          </Link>
        </div>

        {/* Card grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {displayed.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Mobile "view all" link */}
        {featuredOnly && (
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projects"
              className="font-mono text-xs text-muted hover:text-paper transition-colors duration-200"
            >
              view all projects →
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
