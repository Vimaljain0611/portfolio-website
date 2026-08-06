// src/app/showcase/fl-9k2m7x/components/WorkGrid.tsx
// Server Component — reuses ShowcaseCard primitive.
import { ShowcaseCard } from "@/components/showcase/ShowcaseCard";
import type { FreelanceWork } from "@/types";

interface WorkGridProps {
  items: FreelanceWork[];
}

export function WorkGrid({ items }: WorkGridProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {items.map((item, i) => (
        // ShowcaseCard accepts FreelanceItem (= FreelanceWork alias) — backward-compat
        <ShowcaseCard key={i} item={item} />
      ))}
    </div>
  );
}
