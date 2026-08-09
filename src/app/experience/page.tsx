import type { Metadata } from "next";
import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Container } from "@/components/layout/Container";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: `Work history and experience — ${profile.name}, ${profile.role} based in ${profile.location}.`,
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <PublicLayout>
      <div className="pt-12 pb-8">
        <Container>
          {/* Back button */}
          <Link
            href="/"
            className="font-mono text-xs text-muted hover:text-signal transition-colors duration-200 inline-flex items-center gap-1.5 mb-8 border border-ink-soft px-3 py-1.5 rounded bg-ink-soft/40"
          >
            ← Back to Home
          </Link>

          <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-3">
            Build Log / Experience
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-paper font-semibold">
            Experience
          </h1>
          <p className="text-muted text-sm mt-4 max-w-lg">
            {experience.length} Entries across Tech, Business, Events, and Community work.
          </p>
        </Container>
      </div>
      {/* Re-uses the same ExperienceSection component as the home page,
          but with section numbering suppressed on the standalone page */}
      <ExperienceSection entries={experience} sectionLabel="All Entries" />
    </PublicLayout>
  );
}
