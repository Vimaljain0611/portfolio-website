// src/components/sections/ProjectCard.tsx
// Log-entry style card: mono tag/date header + title + one-liner + chips + links
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { formatMonth } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col gap-4 h-full">
      {/* ── Log entry header ── */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
          <span className="border border-muted/30 px-1.5 py-0.5 rounded text-signal/80">
            {project.tag}
          </span>
          <span>{formatMonth(project.date)}</span>
        </div>
        {project.featured && (
          <span className="font-mono text-[10px] border border-signal/25 text-signal/60 px-1.5 py-0.5 rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* ── Title ── */}
      <Link href={`/projects/${project.slug}`} className="group block">
        <h3 className="font-display text-xl text-paper font-semibold group-hover:text-signal transition-colors duration-200 leading-snug">
          {project.title}
        </h3>
      </Link>

      {/* ── Description ── */}
      <p className="text-muted text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* ── Stack chips ── */}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Chip key={tech} label={tech} />
        ))}
      </div>

      {/* ── Links ── */}
      <div className="flex items-center gap-3 pt-1 border-t border-ink-soft/50">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-signal hover:text-signal/70 transition-colors duration-200 flex items-center gap-1"
          >
            Live ↗
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted hover:text-paper transition-colors duration-200 flex items-center gap-1"
          >
            Repo ↗
          </a>
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="font-mono text-xs text-muted hover:text-paper transition-colors duration-200 ml-auto"
        >
          Details →
        </Link>
      </div>
    </Card>
  );
}
