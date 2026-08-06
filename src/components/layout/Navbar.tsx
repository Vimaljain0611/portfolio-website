// src/components/layout/Navbar.tsx
// Server Component — no "use client" needed.
// IMPORTANT: Never add a link to /showcase here.
// Motion (spec §6): nav links use .link-underline — scaleX underline draw on hover.

import Link from "next/link";
import { Container } from "./Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/#about", label: "about" },
  { href: "/#skills", label: "skills" },
  { href: "/#experience", label: "experience" },
  { href: "/#projects", label: "projects" },
  { href: "/#contact", label: "contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-soft/60 backdrop-blur-sm bg-ink/80 transition-colors duration-200">
      <Container className="flex items-center justify-between h-14">
        {/* Logo — mono text mark, no image */}
        <Link
          href="/"
          className="font-mono text-sm text-paper hover:text-signal transition-colors duration-200"
          aria-label="Home"
        >
          <span className="text-signal">~/</span>
          {profile.name.toLowerCase().replace(/\s+/g, "-")}
        </Link>

        {/* Nav links & Theme Toggle */}
        <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
          <ul className="flex items-center gap-4 sm:gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline font-mono text-xs text-muted hover:text-paper transition-colors duration-200 tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {profile.resumeUrl && (
              <li>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs border border-signal/40 text-signal px-3 py-1.5 rounded hover:bg-signal/10 transition-colors duration-200"
                >
                  resume ↗
                </a>
              </li>
            )}
          </ul>

          <div className="border-l border-ink-soft/60 pl-3 sm:pl-4">
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  );
}
