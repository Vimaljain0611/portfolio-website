// src/app/showcase/fl-9k2m7x/page.tsx
// HIDDEN ROUTE — not linked from any public page.
// Structure: Team → Services → Work/Demos → Inquiry CTA
// Tone: client-facing, not recruiter-facing.
import type { Metadata } from "next";
import { TeamGrid } from "./components/TeamGrid";
import { ServicesGrid } from "./components/ServicesGrid";
import { WorkGrid } from "./components/WorkGrid";
import { freelanceTeam } from "@/data/freelanceTeam";
import { freelanceServices } from "@/data/freelanceServices";
import { freelanceWork } from "@/data/freelanceWork";

export const metadata: Metadata = {
  title: "Client Work",
  robots: { index: false, follow: false },
};

function SectionDivider({ label, count }: { label: string; count?: number }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="font-mono text-xs border border-signal/30 text-signal/70 px-2 py-0.5 rounded">
        {label}
      </span>
      <div className="flex-1 h-px bg-ink-soft/60" />
      {count !== undefined && (
        <span className="font-mono text-[10px] text-muted/40">{count}</span>
      )}
    </div>
  );
}

export default function ShowcasePage() {
  return (
    <div className="pt-12 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      {/* ── Page header ──────────────────────────────────────────────────── */}
      <div>
        <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-3">
          freelance studio
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-paper font-semibold leading-tight">
          We build Shopify &amp; WordPress sites that convert.
        </h1>
        <p className="text-muted text-sm mt-4 max-w-xl leading-relaxed">
          A small specialist team. We handle the full build — design direction,
          development, and handover — so you don&apos;t need to manage multiple freelancers.
        </p>
      </div>

      {/* ── 1. Team ──────────────────────────────────────────────────────── */}
      <div>
        <SectionDivider label="team" count={freelanceTeam.length} />
        <TeamGrid members={freelanceTeam} />
      </div>

      {/* ── 2. Services ──────────────────────────────────────────────────── */}
      <div>
        <SectionDivider label="services &amp; expertise" count={freelanceServices.length} />
        <ServicesGrid services={freelanceServices} />
      </div>

      {/* ── 3. Work / Demos ──────────────────────────────────────────────── */}
      <div>
        <SectionDivider label="selected work" count={freelanceWork.length} />
        <WorkGrid items={freelanceWork} />
      </div>

      {/* ── 4. Inquiry CTA ───────────────────────────────────────────────── */}
      <div className="border border-ink-soft/70 rounded-lg p-8 bg-ink-soft/20">
        <h2 className="font-display text-2xl text-paper font-semibold mb-2">
          Have a project in mind?
        </h2>
        <p className="text-muted text-sm mb-6 max-w-md leading-relaxed">
          Tell us what you&apos;re building — platform, timeline, and any requirements.
          We&apos;ll get back to you within 24 hours.
        </p>
        <a
          href="mailto:jvimal858@gmail.com?subject=Project%20Enquiry"
          className="inline-flex items-center gap-2 font-mono text-xs border border-signal/40 text-signal px-5 py-2.5 rounded hover:bg-signal/10 transition-colors duration-200"
        >
          send an enquiry ↗
        </a>
        <p className="font-mono text-[10px] text-muted/40 mt-4">
          Or WhatsApp / call — contact details on request.
        </p>
      </div>

    </div>
  );
}
