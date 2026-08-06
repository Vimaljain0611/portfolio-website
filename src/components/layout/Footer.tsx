// src/components/layout/Footer.tsx
// Server Component.
// IMPORTANT: Never add a link to /showcase here.
// Motion (spec §6): social links use .link-underline — scaleX underline draw on hover.

import { Container } from "./Container";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-soft/60 py-8 mt-24">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name} — {profile.role}
        </p>

        {/* Social links */}
        <nav aria-label="Social links">
          <ul className="flex items-center gap-5">
            {profile.socials.github && (
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-mono text-xs text-muted hover:text-paper transition-colors duration-200"
                >
                  github
                </a>
              </li>
            )}
            {profile.socials.linkedin && (
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-mono text-xs text-muted hover:text-paper transition-colors duration-200"
                >
                  linkedin
                </a>
              </li>
            )}
            {profile.socials.email && (
              <li>
                <a
                  href={`mailto:${profile.socials.email}`}
                  className="link-underline font-mono text-xs text-muted hover:text-paper transition-colors duration-200"
                >
                  email
                </a>
              </li>
            )}
          </ul>
        </nav>

        {/* Built-with note */}
        <p className="font-mono text-xs text-muted/50 hidden sm:block">
          built with Next.js + Tailwind
        </p>
      </Container>
    </footer>
  );
}
