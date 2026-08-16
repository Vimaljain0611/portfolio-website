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

      {/* Image or Domain Banner */}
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
      ) : item.liveUrl ? (
        <div className="rounded border border-signal/20 bg-signal/5 h-24 flex items-center justify-center p-4">
          <span className="font-mono text-xs text-signal/80 truncate">
            {item.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </span>
        </div>
      ) : null}

      {/* Link */}
      {item.liveUrl && (
        <div className="pt-2 border-t border-ink-soft/50">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-signal hover:text-signal/70 transition-colors duration-200 flex items-center gap-1 font-medium"
          >
            View Live ↗
          </a>
        </div>
      )}
    </Card>
  );
}
