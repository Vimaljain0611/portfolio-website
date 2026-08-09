// src/components/sections/StatusLine.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Hero section featuring typewriter status line, social pills, intro bio,
// and a 100% responsive 2-column layout with Tech Stack SVG badges.
// ─────────────────────────────────────────────────────────────────────────────

import { profile } from "@/data/profile";
import { Container } from "@/components/layout/Container";

const statusLabel: Record<string, string> = {
  "Open to Work": "open_to_work",
  "open to work": "open_to_work",
  Employed: "employed",
  employed: "employed",
  Freelancing: "freelancing",
  freelancing: "freelancing",
};

const statusColor: Record<string, string> = {
  "Open to Work": "text-signal",
  "open to work": "text-signal",
  Employed: "text-paper",
  employed: "text-paper",
  Freelancing: "text-signal/70",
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
      className="status-pill font-mono text-[11px] inline-flex items-center gap-1.5 border border-ink-soft/80 rounded px-2.5 py-1 text-muted max-w-full truncate"
      style={{ animationDelay: delay }}
    >
      <span className="text-muted/60 shrink-0">{label}:</span>
      <span className="text-paper truncate">{value}</span>
    </span>
  );
}

function TechStackCard() {
  const techLogos = [
    {
      name: "React.js",
      category: "Frontend",
      color: "text-[#61DAFB]",
      bgColor: "bg-[#61DAFB]/10",
      borderColor: "border-[#61DAFB]/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Node.js",
      category: "Backend",
      color: "text-[#5FA04E]",
      bgColor: "bg-[#5FA04E]/10",
      borderColor: "border-[#5FA04E]/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3zM5 9.3l6 3.3v6.7l-6-3.3V9.3zm14 6.7l-6 3.3v-6.7l6-3.3v6.7z" />
        </svg>
      ),
    },
    {
      name: "MongoDB",
      category: "Database",
      color: "text-[#47A248]",
      bgColor: "bg-[#47A248]/10",
      borderColor: "border-[#47A248]/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C11.5 5 8 9 8 14c0 3.3 2.7 6 6 6s6-2.7 6-6c0-5-3.5-9-4-12-1 3-2 5-4 0z" />
        </svg>
      ),
    },
    {
      name: "TypeScript",
      category: "Language",
      color: "text-[#3178C6]",
      bgColor: "bg-[#3178C6]/10",
      borderColor: "border-[#3178C6]/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 1.5h21v21h-21v-21zm10.2 13.5c.3.9 1.1 1.5 2.3 1.5 1.3 0 2.2-.6 2.2-1.6 0-2.3-6.1-1.3-6.1-5.7 0-2.3 1.9-3.9 4.8-3.9 2.5 0 4.1 1.2 4.6 2.8h-2.3c-.3-.8-1-1.2-2.3-1.2-1.3 0-2.1.6-2.1 1.5 0 2.1 6.1 1.2 6.1 5.6 0 2.6-2.1 4.1-5.1 4.1-2.9 0-4.6-1.4-5.1-3.1h3zM6.5 8.7h5.1v2.1H9.1v7.9H6.5v-7.9H4v-2.1h2.5z" />
        </svg>
      ),
    },
    {
      name: "Next.js",
      category: "Framework",
      color: "text-paper",
      bgColor: "bg-paper/10",
      borderColor: "border-paper/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.72 17.72L12.5 10.5v7.22h-1.8V6.28h1.8l5.22 7.22V6.28h1.8v11.44h-1.8zM6.28 6.28h1.8v11.44h-1.8V6.28z" />
        </svg>
      ),
    },
    {
      name: "AI & RAG",
      category: "LLM / Vectors",
      color: "text-signal",
      bgColor: "bg-signal/10",
      borderColor: "border-signal/30",
      svg: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v4m0 12v4M2 12h4m12 0h4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-ink-soft/40 border border-ink-soft/80 rounded-xl p-4 sm:p-6 relative overflow-hidden backdrop-blur-sm shadow-xl">
      <div className="flex items-center justify-between border-b border-ink-soft/60 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
        </div>
        <span className="font-mono text-[10px] text-muted/60 tracking-wider uppercase">
          stack_overview.json
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {techLogos.map((item) => (
          <div
            key={item.name}
            className={`p-2 sm:p-3 rounded-lg border ${item.borderColor} ${item.bgColor} transition-all duration-200 hover:scale-[1.02] flex items-center gap-2 sm:gap-3`}
          >
            <div className={`${item.color} shrink-0`}>{item.svg}</div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] sm:text-xs font-medium text-paper truncate">
                {item.name}
              </div>
              <div className="font-mono text-[9px] text-muted/70 truncate">
                {item.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-ink-soft/60 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-muted/70">
        <span>5+ Yrs Full-Stack Exp</span>
        <span className="text-signal font-medium">MERN + AI Ready</span>
      </div>
    </div>
  );
}

export function StatusLine() {
  const statusKey = profile.status in statusLabel ? profile.status : "employed";
  const colorClass = statusColor[statusKey] ?? "text-paper";
  const typewriterText = `> ${profile.name} :: ${profile.role}`;

  return (
    <section
      id="hero"
      className="hero-enter pt-10 pb-10 sm:pt-20 sm:pb-16 overflow-hidden"
      aria-label="Status and introduction"
    >
      <Container>
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-center">
          {/* ── Left Column: Intro & Status ── */}
          <div className="min-w-0">
            {/* Terminal prompt line */}
            <div className="mb-2">
              <span className="font-mono text-[10px] sm:text-xs text-muted/60 tracking-widest uppercase">
                Build Log / Latest Status
              </span>
            </div>

            {/* Typewriter headline */}
            <div className="flex items-baseline gap-0 mb-4 max-w-full overflow-x-auto no-scrollbar">
              <span
                className="typewriter-line typewriter-cursor font-mono text-lg sm:text-2xl md:text-3xl text-paper leading-tight"
                style={{ animationTimingFunction: `steps(${typewriterText.length}, end)` }}
                aria-label={typewriterText}
              >
                {typewriterText}
              </span>
            </div>

            {/* Live status readout */}
            <div
              className="flex items-center gap-2 font-mono text-xs sm:text-sm mb-5"
              aria-live="polite"
            >
              <span className="pulse-dot" aria-hidden="true" />
              <span className={colorClass}>{profile.status}</span>
              <span className="text-muted/40">·</span>
              <span className="text-muted">{profile.location}</span>
            </div>

            {/* Social / Meta pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {profile.socials.github && (
                <StatusPill
                  label="GitHub"
                  value={profile.socials.github.replace("https://github.com/", "@")}
                  delay="2.8s"
                />
              )}
              {profile.socials.linkedin && (
                <StatusPill
                  label="LinkedIn"
                  value="in/vimal-jain-dev"
                  delay="3.0s"
                />
              )}
              {profile.socials.email && (
                <StatusPill
                  label="Email"
                  value={profile.socials.email}
                  delay="3.2s"
                />
              )}
            </div>

            {/* Bio excerpt */}
            <p className="font-sans text-muted max-w-xl text-sm sm:text-base leading-relaxed border-l-2 border-signal/30 pl-3 sm:pl-4">
              {profile.heroIntro ?? `${profile.bio.split(".")[0]}.`}
            </p>
          </div>

          {/* ── Right Column: Tech Stack SVG Cards ── */}
          <div className="mt-2 lg:mt-0">
            <TechStackCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
