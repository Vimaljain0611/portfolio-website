import type { Metadata } from "next";
import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Container } from "@/components/layout/Container";
import { FilterableProjectGrid } from "@/components/sections/FilterableProjectGrid";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: `All projects by ${profile.name} — ${profile.role} based in ${profile.location}.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  // Sort descending by date; filtering is handled client-side inside FilterableProjectGrid
  const sorted = [...projects].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PublicLayout>
      <div className="pt-12 pb-24">
        <Container>
          {/* Back button */}
          <Link
            href="/"
            className="font-mono text-xs text-muted hover:text-signal transition-colors duration-200 inline-flex items-center gap-1.5 mb-8 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/40"
          >
            ← back to home
          </Link>

          {/* Page header */}
          <div className="mb-10">
            <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-3">
              build log / all entries
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-paper font-semibold">
              Projects
            </h1>
          </div>

          {/* Filterable grid — client component handles category filter state */}
          <FilterableProjectGrid projects={sorted} />
        </Container>
      </div>
    </PublicLayout>
  );
}
