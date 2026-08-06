// src/data/freelanceWork.ts
// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDER CONTENT — used ONLY by the hidden /showcase/fl-9k2m7x route.
// Never imported by any public page component.
// To add a client: append one object to the array below. No component edits.
// ─────────────────────────────────────────────────────────────────────────────

import type { FreelanceItem } from "@/types";

export const freelanceWork: FreelanceItem[] = [
  {
    title: "Premium Apparel Store Redesign",
    platform: "Shopify",
    description:
      "Full theme rebuild for a Mumbai-based fashion label. Custom collection filters, size-guide modal, and a 40% improvement in mobile conversion rate after launch.",
    liveUrl: "https://client-a-example.myshopify.com",
    image: "/images/freelance/apparel-store.png",
    year: "2025",
  },
  {
    title: "Organic Food D2C Launch",
    platform: "Shopify",
    description:
      "End-to-end store setup for a new direct-to-consumer brand: product catalogue, subscription bundles via Recharge, and a custom checkout upsell flow.",
    image: "/images/freelance/food-store.png",
    year: "2024",
  },
  {
    title: "Architecture Studio Website",
    platform: "WordPress",
    description:
      "Bespoke WordPress theme for an architecture firm. Portfolio grid with GSAP-animated project transitions, contact form with CRM integration via WooCommerce webhook.",
    liveUrl: "https://arch-studio-example.com",
    image: "/images/freelance/arch-studio.png",
    year: "2024",
  },
  {
    title: "Restaurant Chain Landing Pages",
    platform: "WordPress",
    description:
      "Multisite WordPress setup for a QSR chain — eight location pages sharing a base theme with per-location menu overrides and Google Maps integration.",
    image: "/images/freelance/restaurant.png",
    year: "2023–2024",
  },
];
