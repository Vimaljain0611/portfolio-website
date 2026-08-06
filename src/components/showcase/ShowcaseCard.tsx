// src/components/showcase/ShowcaseCard.tsx
// Used ONLY by the hidden /showcase route.
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import type { FreelanceItem } from "@/types";

interface ShowcaseCardProps {
  item: FreelanceItem;
}

export function ShowcaseCard({ item }: ShowcaseCardProps) {
  return (
    <Card className="flex flex-col gap-4 h-full">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <Chip label={item.platform} variant="platform" />
        {item.year && (
          <span className="font-mono text-[11px] text-muted">{item.year}</span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-lg text-paper font-semibold leading-snug">
        {item.title}
      </h3>

      {/* Description */}
      <p className="text-muted text-sm leading-relaxed flex-1">
        {item.description}
      </p>

      {/* Image placeholder (shown if no image path) */}
      {item.image ? (
        <div className="rounded border border-ink-soft/50 overflow-hidden bg-ink-soft/40 h-36 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="rounded border border-ink-soft/50 bg-ink-soft/20 h-36 flex items-center justify-center">
          <span className="font-mono text-xs text-muted/40">no preview</span>
        </div>
      )}

      {/* Link */}
      {item.liveUrl && (
        <div className="pt-2 border-t border-ink-soft/50">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-signal hover:text-signal/70 transition-colors duration-200 flex items-center gap-1"
          >
            view live ↗
          </a>
        </div>
      )}
    </Card>
  );
}
