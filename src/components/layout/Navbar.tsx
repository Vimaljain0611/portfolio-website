// src/components/layout/Navbar.tsx
// Responsive navigation bar with smooth theme toggle and single Detail Resume download button.

import Link from "next/link";
import { Container } from "./Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-soft/60 backdrop-blur-sm bg-ink/80 transition-colors duration-200">
      <Container className="flex items-center justify-between h-14 gap-2">
        {/* Logo */}
        <Link
          href="/"
          className="font-mono text-xs sm:text-sm text-paper hover:text-signal transition-colors duration-200 shrink-0"
          aria-label="Home"
        >
          <span className="text-signal">~/</span>
          {profile.name.toLowerCase().replace(/\s+/g, "-")}
        </Link>

        {/* Nav links & Theme Toggle */}
        <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-6 min-w-0">
          <ul className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-1 shrink min-w-0">
            {navLinks.map((link) => (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  className="link-underline font-mono text-xs text-muted hover:text-paper transition-colors duration-200 tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Single Detail Resume Download Button */}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download="Vimal_Jain_Detail_Resume.pdf"
              className="font-mono text-xs border border-signal/40 text-signal px-2.5 py-1 rounded hover:bg-signal/10 transition-colors duration-200 inline-flex items-center gap-1 shrink-0"
            >
              <span>Detail Resume</span>
              <span className="text-[10px]">↓</span>
            </a>
          )}

          <div className="border-l border-ink-soft/60 pl-2 sm:pl-4 shrink-0">
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  );
}
