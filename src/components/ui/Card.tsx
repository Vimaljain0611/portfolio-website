// src/components/ui/Card.tsx
// Card hover: lift(-4px) + border shifts to --signal tint on hover (spec §4).
// The lift/shadow lives in .card-hover (globals.css);
// border color is handled here via Tailwind so it can be toggled per-variant.
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-ink-soft/30 p-5",
        // Default border + hover state — border-color transition is in .card-hover
        "border-ink-soft/70 hover:border-signal/40",
        hover && "card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
