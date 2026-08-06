// src/app/showcase/fl-9k2m7x/components/TeamGrid.tsx
// Server Component — no interactivity needed.
import type { TeamMember } from "@/types";

interface TeamGridProps {
  members: TeamMember[];
}

function Initials({ name }: { name: string }) {
  const parts = name.trim().split(" ");
  const initials = parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`
    : name.slice(0, 2);
  return (
    <div className="w-14 h-14 rounded-full bg-ink-soft border border-signal/20 flex items-center justify-center shrink-0">
      <span className="font-mono text-sm text-signal">{initials.toUpperCase()}</span>
    </div>
  );
}

export function TeamGrid({ members }: TeamGridProps) {
  return (
    <div className="flex flex-wrap gap-6">
      {members.map((member) => (
        <div key={member.name} className="flex items-center gap-4">
          {member.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.avatar}
              alt={member.name}
              className="w-14 h-14 rounded-full object-cover border border-ink-soft"
              loading="lazy"
            />
          ) : (
            <Initials name={member.name} />
          )}
          <div>
            <p className="font-display text-paper font-semibold text-base leading-tight">
              {member.name}
            </p>
            <p className="font-mono text-[11px] text-muted mt-0.5">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
