"use client";
// src/components/sections/FilterableProjectGrid.tsx
// Client wrapper for /projects page — category filter bar + animated card transitions.
//
// Motion (spec §3): when filter changes, current cards fade out and incoming cards
// fade+rise in. AnimatePresence mode="wait" + motion.div with layout prop on each
// card prevents layout jump — cards reposition smoothly as grid reshapes.

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, type Transition } from "framer-motion";
import { FilterChips } from "@/components/ui/FilterChips";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/types";

const FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "work", label: "Work" },
  { value: "personal", label: "Personal" },
  { value: "vibe-coded", label: "Vibe-coded" },
];

interface FilterableProjectGridProps {
  projects: Project[];
}

export function FilterableProjectGrid({ projects }: FilterableProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const shouldReduce = useReducedMotion();

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => (p.category ?? "personal") === activeFilter);

  const count = filtered.length;

  // Per-card transition — staggered by index
  const cardTransition = (i: number): Transition => ({
    duration: shouldReduce ? 0.01 : 0.25,
    ease: "easeOut",
    delay: shouldReduce ? 0 : i * 0.05,
  });

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <FilterChips
          options={FILTER_OPTIONS}
          defaultValue="all"
          onChange={setActiveFilter}
        />
        <span className="font-mono text-[11px] text-muted/60 shrink-0">
          {count} {count === 1 ? "entry" : "entries"}
        </span>
      </div>

      {/* Animated grid — AnimatePresence tracks which cards enter/exit */}
      {filtered.length === 0 ? (
        <p className="font-mono text-xs text-muted py-8">
          No projects in this category yet.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: shouldReduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={cardTransition(i)}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
