// src/components/ui/Chip.tsx
// Chip hover (spec §5): background fills to low-opacity --signal tint.
// Transition is CSS only — no JS needed for a hover state.
import { cn } from "@/lib/utils";

interface ChipProps {
  label: string;
  className?: string;
  variant?: "default" | "platform";
}

export function Chip({ label, className, variant = "default" }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-block font-mono text-[11px] leading-none px-2 py-1 rounded border tracking-wide",
        // Duration matches card hover for consistency across interactions
        "transition-colors duration-150",
        variant === "default" &&
          "border-muted/30 text-muted bg-ink-soft/40 hover:bg-signal/10 hover:border-signal/40 hover:text-signal",
        variant === "platform" &&
          "border-signal/30 text-signal bg-signal/5 hover:bg-signal/15",
        className
      )}
    >
      {label}
    </span>
  );
}
