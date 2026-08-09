"use client";
// src/components/sections/ExperienceSection.tsx
// Filterable experience list — categories: tech / business / event / volunteer.
// Motion (spec §3): filter transitions animate entries with AnimatePresence.

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, type Transition } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { FilterChips } from "@/components/ui/FilterChips";
import type { Experience, ExperienceCategory } from "@/types";

import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const CATEGORY_LABELS: Record<ExperienceCategory | "all", string> = {
  all: "All",
  tech: "Tech",
  business: "Business",
  event: "Events",
  volunteer: "Volunteer",
};

const FILTER_OPTIONS = (["all", "tech", "business", "event", "volunteer"] as const).map(
  (v) => ({ value: v, label: CATEGORY_LABELS[v] })
);

const CATEGORY_ACCENT: Record<ExperienceCategory, string> = {
  tech: "text-signal border-signal/30",
  business: "text-paper/80 border-paper/20",
  event: "text-muted border-muted/30",
  volunteer: "text-muted border-muted/30",
};

interface ExperienceSectionProps {
  entries: Experience[];
  sectionLabel?: string;
}

export function ExperienceSection({
  entries,
  sectionLabel = "Section.03",
}: ExperienceSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const shouldReduce = useReducedMotion();

  const filtered =
    activeFilter === "all"
      ? entries
      : entries.filter((e) => e.category === activeFilter);

  const entryTransition = (i: number): Transition => ({
    duration: shouldReduce ? 0.01 : 0.2,
    ease: "easeOut",
    delay: shouldReduce ? 0 : i * 0.04,
  });



  return (
    <section id="experience" className="py-12 sm:py-16 border-t border-ink-soft/40">
      <Container>
        <RevealOnScroll>
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            {/* Sticky Section label + heading */}
            <div className="md:sticky md:top-24 self-start">
              <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
                {sectionLabel}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight">
                Experience
              </h2>
              <p className="font-mono text-[11px] text-muted mt-3 leading-relaxed max-w-[18ch]">
                Beyond tech — repair, retail, and event work that shaped how I work.
              </p>
            </div>

            {/* Filter + list */}
            <div>
              <FilterChips
                options={FILTER_OPTIONS}
                defaultValue="all"
                onChange={setActiveFilter}
                className="mb-8"
              />

              {filtered.length === 0 ? (
                <p className="font-mono text-xs text-muted">
                  No entries in this category yet.
                </p>
              ) : (
                <ul className="divide-y divide-ink-soft/40">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filtered.map((entry, i) => (
                      <motion.li
                        key={`${entry.category}-${entry.org}-${entry.role}`}
                        layout
                        initial={{ opacity: 0, y: shouldReduce ? 0 : 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={entryTransition(i)}
                      >
                        <ExperienceRow entry={entry} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}

function ExperienceRow({ entry }: { entry: Experience }) {
  const accentClass = CATEGORY_ACCENT[entry.category];

  return (
    <div className="py-4 group">
      {/* One-line summary row — responsive layout for mobile */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
          <span
            className={`font-mono text-[10px] border px-1.5 py-0.5 rounded shrink-0 ${accentClass}`}
          >
            {entry.category.charAt(0).toUpperCase() + entry.category.slice(1)}
          </span>
          <span className="font-mono text-xs sm:text-sm text-paper">
            {entry.role}
            <span className="text-muted"> · {entry.org}</span>
          </span>
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] text-muted/60 shrink-0">
          {entry.period}
        </span>
      </div>

      {/* Summary — always visible */}
      <p className="text-muted text-sm mt-1.5 leading-relaxed">
        {entry.summary}
      </p>

      {/* Expandable details — browser-native, zero JS */}
      {entry.details && (
        <details className="mt-2 group/details">
          <summary className="font-mono text-[11px] text-muted/60 hover:text-signal cursor-pointer list-none flex items-center gap-1 w-fit transition-colors duration-150">
            <span className="group-open/details:hidden">+ More</span>
            <span className="hidden group-open/details:inline">− Less</span>
          </summary>
          <p className="text-muted text-sm mt-2 leading-relaxed border-l border-signal/20 pl-3">
            {entry.details}
          </p>
        </details>
      )}
    </div>
  );
}
