// src/components/layout/PublicLayout.tsx
// Wraps all public-facing pages with Navbar + Footer.
// The showcase route does NOT use this — it has its own distinct layout.
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PublicLayoutProps {
  children: React.ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
