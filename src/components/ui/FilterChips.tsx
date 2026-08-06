"use client";
// src/components/ui/FilterChips.tsx
// Shared filterable tag-bar — used by Experience section and Projects page.
// Mono-tag style matching the existing Chip component aesthetic.

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  /** Default selected value. Defaults to the first option's value. */
  defaultValue?: string;
  onChange: (value: string) => void;
  className?: string;
}

export function FilterChips({
  options,
  defaultValue,
  onChange,
  className,
}: FilterChipsProps) {
  const [active, setActive] = useState(defaultValue ?? options[0]?.value ?? "all");

  function handleSelect(value: string) {
    setActive(value);
    onChange(value);
  }

  return (
    <div
      role="group"
      aria-label="Filter options"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((opt) => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            aria-pressed={isActive}
            className={cn(
              "font-mono text-[11px] tracking-wide px-3 py-1.5 rounded border transition-all duration-150",
              isActive
                ? "border-signal text-signal bg-signal/10"
                : "border-muted/30 text-muted hover:border-paper/40 hover:text-paper bg-transparent"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
