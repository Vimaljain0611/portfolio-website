// src/app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Container } from "@/components/layout/Container";
import { Chip } from "@/components/ui/Chip";
import { projects } from "@/data/projects";
import { formatMonth } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <PublicLayout>
      <div className="pt-16 pb-24">
        <Container className="max-w-2xl">
          {/* Navigation bar */}
          <div className="flex items-center gap-2 mb-8 font-mono text-xs text-muted">
            <Link
              href="/projects"
              className="hover:text-signal transition-colors duration-200 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/40"
            >
              ← Back to Projects
            </Link>
            <span className="text-muted/40">/</span>
            <Link
              href="/"
              className="hover:text-signal transition-colors duration-200 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/40"
            >
              Home
            </Link>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-muted mb-4">
            <span className="border border-muted/30 px-1.5 py-0.5 rounded text-signal/80">
              {project.tag}
            </span>
            <span>{formatMonth(project.date)}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-muted text-base leading-relaxed border-l-2 border-signal/30 pl-4 mb-8">
            {project.description}
          </p>

          {project.longDescription && (
            <div className="mb-8 space-y-3">
              {project.longDescription.split("\n").filter(Boolean).map((line, i) => {
                const trimmed = line.trim();
                if (trimmed.startsWith("### ")) {
                  return (
                    <h3 key={i} className="font-display text-lg text-paper font-semibold pt-4 pb-1">
                      {trimmed.replace(/^###\s+/, "")}
                    </h3>
                  );
                }
                if (trimmed.startsWith("• ") || trimmed.startsWith("- ")) {
                  return (
                    <div key={i} className="flex items-start gap-2 pl-2 text-muted text-sm leading-relaxed">
                      <span className="text-signal shrink-0">•</span>
                      <span>{trimmed.replace(/^[•\-]\s+/, "")}</span>
                    </div>
                  );
                }
                return (
                  <p key={i} className="text-muted text-sm leading-relaxed">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          )}

          <div className="mb-8">
            <p className="font-mono text-xs text-muted/60 uppercase tracking-widest mb-3">
              Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Chip key={tech} label={tech} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-6 border-t border-ink-soft/50">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs border border-signal/40 text-signal px-4 py-2 rounded hover:bg-signal/10 transition-colors duration-200"
              >
                Live Demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs border border-paper/20 text-paper px-4 py-2 rounded hover:bg-ink-soft transition-colors duration-200"
              >
                View Repo ↗
              </a>
            )}
          </div>
        </Container>
      </div>
    </PublicLayout>
  );
}
