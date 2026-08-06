// src/components/sections/Skills.tsx
import { Container } from "@/components/layout/Container";
import { Chip } from "@/components/ui/Chip";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="py-20 border-t border-ink-soft/40">
      <Container>
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          {/* Section label */}
          <div>
            <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
              section.02
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight">
              Skills
            </h2>
            <p className="font-mono text-xs text-muted mt-3">
              {profile.skills.length} tools in the stack
            </p>
          </div>

          {/* Skills chip grid */}
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <Chip key={skill} label={skill} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
