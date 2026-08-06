// src/app/showcase/fl-9k2m7x/components/ServicesGrid.tsx
// Server Component — no interactivity needed.
import type { FreelanceService } from "@/types";

interface ServicesGridProps {
  services: FreelanceService[];
}

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {services.map((service) => (
        <div
          key={service.name}
          className="border border-ink-soft/70 rounded-lg p-4 bg-ink-soft/20"
        >
          <h3 className="font-mono text-sm text-paper font-medium mb-1.5">
            {service.name}
          </h3>
          <p className="text-muted text-sm leading-relaxed">{service.description}</p>
        </div>
      ))}
    </div>
  );
}
