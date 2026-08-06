// src/app/showcase/fl-9k2m7x/layout.tsx
// ─────────────────────────────────────────────────────────────────────────────
// HIDDEN ROUTE RULES — do not break:
//   - noindex + nofollow via metadata.robots
//   - Distinct branding — no Navbar/Footer from the main site
//   - This layout is NEVER linked from any public page
//
// NOTE: This is a nested layout under the minimal root layout.
// It does NOT render <html>/<body> — those come from app/layout.tsx.
// It wraps the showcase page with its own isolated header/footer.
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import { profile } from "@/data/profile";

// CRITICAL: noindex + nofollow — must not be crawled or indexed
export const metadata: Metadata = {
  title: {
    default: `Client Work — ${profile.name}`,
    template: `%s | Client Work`,
  },
  description: "Selected freelance client work — Shopify and WordPress projects.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Distinct branding header — deliberately minimal and different from main Navbar */}
      <header className="border-b border-ink-soft/60 py-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted">
              <span className="text-muted/50">~/</span>client-work
            </span>
            <span className="text-muted/30">·</span>
            <span className="font-mono text-[10px] text-muted/50">
              {profile.name}
            </span>
          </div>
          <span className="font-mono text-[10px] text-muted/40 border border-muted/20 px-2 py-0.5 rounded">
            private · not indexed
          </span>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Distinct footer — no social links, no connection to main site */}
      <footer className="border-t border-ink-soft/40 py-6 px-6 mt-16">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <p className="font-mono text-[11px] text-muted/40">
            This page is not publicly linked or indexed by search engines.
          </p>
          <p className="font-mono text-[11px] text-muted/30">
            {profile.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
