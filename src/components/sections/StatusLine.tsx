// src/components/sections/StatusLine.tsx
// ─────────────────────────────────────────────────────────────────────────────
// THE DESIGN RISK — CSS-only typewriter hero
//
// Technique:
//   1. The status text types in via @keyframes typewriter + steps() on width.
//      overflow: hidden + white-space: nowrap clips the text until the
//      animation tick reveals each character. Zero JS, zero hydration cost.
//   2. A blinking underscore cursor via ::after on .typewriter-cursor.
//   3. Three metadata pills (status, location, last-shipped) fade in
//      staggered below, each using animation-delay.
//   4. The --signal pulse dot breathes via @keyframes pulse-dot.
//   5. Under prefers-reduced-motion: all animations disabled in globals.css
//      via a blanket rule — text shows immediately, no flash.
//
// This is a Server Component — no "use client" needed.
// ─────────────────────────────────────────────────────────────────────────────

import { profile } from "@/data/profile";
import { Container } from "@/components/layout/Container";

const statusLabel: Record<string, string> = {
  "open to work": "open_to_work",
  employed: "employed",
  freelancing: "freelancing",
};

const statusColor: Record<string, string> = {
  "open to work": "text-signal",
  employed: "text-paper",
  freelancing: "text-signal/70",
};

interface StatusPillProps {
  label: string;
  value: string;
  delay: string;
}

function StatusPill({ label, value, delay }: StatusPillProps) {
  return (
    <span
      className="status-pill font-mono text-[11px] inline-flex items-center gap-1.5 border border-ink-soft/80 rounded px-2.5 py-1 text-muted"
      style={{ animationDelay: delay }}
    >
      <span className="text-muted/60">{label}:</span>
      <span className="text-paper">{value}</span>
    </span>
  );
}

export function StatusLine() {
  const statusKey = profile.status in statusLabel ? profile.status : "employed";
  const colorClass = statusColor[statusKey] ?? "text-paper";

  // The typewriter text — count chars to set --tw-steps in CSS if customising
  const typewriterText = `> ${profile.name} :: ${profile.role}`;

  return (
    <section
      id="hero"
      className="hero-enter pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
      aria-label="Status and introduction"
    >
      <Container>
        {/* ── Terminal prompt line ── */}
        <div className="mb-3">
          <span className="font-mono text-xs text-muted/60 tracking-widest uppercase">
            build log / latest status
          </span>
        </div>

        {/* ── Typewriter headline ── */}
        <div className="flex items-baseline gap-0 mb-6 overflow-hidden">
          <span
            className="typewriter-line typewriter-cursor font-mono text-xl sm:text-2xl md:text-3xl text-paper leading-tight"
            style={{ animationTimingFunction: `steps(${typewriterText.length}, end)` }}
            aria-label={typewriterText}
          >
            {typewriterText}
          </span>
        </div>

        {/* ── Live status readout ── */}
        <div
          className="flex items-center gap-2 font-mono text-sm mb-8"
          aria-live="polite"
        >
          <span className="pulse-dot" aria-hidden="true" />
          <span className={colorClass}>{profile.status}</span>
          <span className="text-muted/40">·</span>
          <span className="text-muted">{profile.location}</span>
        </div>

        {/* ── Social / Meta pills ── */}
        <div className="flex flex-wrap gap-2 mb-10">
          {profile.socials.github && (
            <StatusPill
              label="github"
              value={profile.socials.github.replace("https://github.com/", "@")}
              delay="2.8s"
            />
          )}
          {profile.socials.linkedin && (
            <StatusPill
              label="linkedin"
              value="in/vimal-jain-dev"
              delay="3.0s"
            />
          )}
          {profile.socials.email && (
            <StatusPill
              label="email"
              value={profile.socials.email}
              delay="3.2s"
            />
          )}
        </div>

        {/* ── Bio excerpt ── */}
        <p className="font-sans text-muted max-w-xl text-sm sm:text-base leading-relaxed border-l-2 border-signal/30 pl-4">
          {profile.heroIntro ?? `${profile.bio.split(".")[0]}.`}
        </p>
      </Container>
    </section>
  );
}
