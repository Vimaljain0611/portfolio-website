"use client";
// src/components/ui/RevealOnScroll.tsx
// Scroll-triggered fade+rise reveal using Framer Motion whileInView (spec §2).
//
// Design rules:
//   - 12px rise, 400ms ease-out — per spec
//   - Triggers once only (viewport: { once: true }) — no re-animation on scroll back
//   - Uses useReducedMotion() — when OS flag is set, skips to final state instantly
//   - margin: "-60px" means the animation starts slightly before element enters view
//     so content is never invisible at the scroll position the user lands on

import { motion, useReducedMotion } from "framer-motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  /** Stagger delay in seconds — use 0.05–0.15 increments for sibling sections */
  delay?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  delay = 0,
  className,
}: RevealOnScrollProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
        delay: shouldReduce ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
