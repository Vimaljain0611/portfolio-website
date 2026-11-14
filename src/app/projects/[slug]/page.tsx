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

function renderInlineFormatting(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="text-paper font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="font-mono text-xs bg-ink-soft/80 border border-ink-soft px-1.5 py-0.5 rounded text-signal"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function renderMarkdownContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        elements.push(
          <pre
            key={`code-${i}`}
            className="font-mono text-xs bg-ink-soft/50 border border-ink-soft rounded-lg p-3.5 my-3 text-signal/90 overflow-x-auto leading-relaxed shadow-inner"
          >
            <code>{codeBuffer.join("\n")}</code>
          </pre>
        );
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeBuffer = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (!trimmed) continue;

    if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${i}`}
          className="font-display text-lg sm:text-xl text-paper font-semibold pt-5 pb-1 border-b border-ink-soft/40 mb-2"
        >
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    } else if (trimmed.startsWith("#### ")) {
      elements.push(
        <h4
          key={`h4-${i}`}
          className="font-display text-base text-paper font-medium pt-2 pb-0.5"
        >
          {trimmed.replace(/^####\s+/, "")}
        </h4>
      );
    } else if (trimmed.startsWith("> ")) {
      elements.push(
        <div
          key={`quote-${i}`}
          className="border-l-2 border-signal/60 bg-signal/5 pl-3.5 py-2 my-2 rounded-r text-muted text-xs sm:text-sm leading-relaxed"
        >
          {renderInlineFormatting(trimmed.replace(/^>\s+/, ""))}
        </div>
      );
    } else if (trimmed.startsWith("• ") || trimmed.startsWith("- ")) {
      elements.push(
        <div
          key={`li-${i}`}
          className="flex items-start gap-2 pl-2 text-muted text-sm leading-relaxed"
        >
          <span className="text-signal shrink-0 mt-0.5 font-bold">•</span>
          <span>{renderInlineFormatting(trimmed.replace(/^[•\-]\s+/, ""))}</span>
        </div>
      );
    } else {
      elements.push(
        <p key={`p-${i}`} className="text-muted text-sm leading-relaxed">
          {renderInlineFormatting(trimmed)}
        </p>
      );
    }
  }

  return elements;
}

export default function ProjectDetailPage({ params }: Props) {
  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  if (currentIndex === -1) notFound();

  const project = projects[currentIndex];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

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
              {renderMarkdownContent(project.longDescription)}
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

          {/* Project pagination bar */}
          <div className="flex items-center justify-between gap-4 pt-8 mt-10 border-t border-ink-soft/40 font-mono text-xs text-muted">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="hover:text-signal transition-colors duration-200 flex items-center gap-1.5 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/30 max-w-[48%] truncate"
              >
                <span className="shrink-0">←</span>
                <span className="truncate">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="hover:text-signal transition-colors duration-200 flex items-center gap-1.5 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/30 max-w-[48%] truncate ml-auto"
              >
                <span className="truncate">{nextProject.title}</span>
                <span className="shrink-0">→</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </Container>
      </div>
    </PublicLayout>
  );
}
