"use client";
// src/components/sections/About.tsx
import { Container } from "@/components/layout/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { profile } from "@/data/profile";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 border-t border-ink-soft/40">
      <Container>
        <RevealOnScroll>
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            {/* Sticky Section label + heading */}
            <div className="md:sticky md:top-24 self-start">
              <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
                Section.01
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight">
                About
              </h2>
            </div>

            {/* Bio content */}
            <div className="space-y-4">
              {profile.bio.split("\n").filter(Boolean).map((para, i) => (
                <p key={i} className="text-muted leading-relaxed text-sm sm:text-base">
                  {para.trim()}
                </p>
              ))}

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={profile.shortResumeUrl || "/short-resume.pdf"}
                  download="Vimal_Jain_Short_Resume.pdf"
                  className="font-mono text-xs border border-signal/50 text-signal px-3.5 py-2 rounded hover:bg-signal/10 transition-colors duration-200 inline-flex items-center gap-1.5 font-medium shadow-sm"
                >
                  Short Resume ↓
                </a>
                <a
                  href={profile.detailedResumeUrl || "/detailed-resume.pdf"}
                  download="Vimal_Jain_Detail_Resume.pdf"
                  className="font-mono text-xs border border-signal/30 text-signal/90 px-3.5 py-2 rounded hover:bg-signal/10 transition-colors duration-200 inline-flex items-center gap-1.5 font-medium shadow-sm"
                >
                  Detail Resume ↓
                </a>
                <Link
                  href="/#contact"
                  className="font-mono text-xs border border-paper/20 text-paper px-4 py-2 rounded hover:bg-ink-soft transition-colors duration-200"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
