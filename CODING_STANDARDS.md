# CODING_STANDARDS.md — Architecture & Component Guidelines

## 1. Next.js App Router Architecture
- **Server Components by Default:** Keep components as Server Components unless browser interactivity, client state, or Framer Motion hooks are required.
- **Client Components:** Mark with `"use client"` at the top of the file. Keep client component wrappers thin.
- **Data Centralization:** All content lives in typed schemas in `src/data/*.ts`. Components consume typed objects from `@/data/*`.

## 2. TypeScript Quality
- Strict mode enabled (`tsconfig.json`).
- Centralized interfaces exported from `src/types/index.ts`.
- Zero `any` types across production routes.

## 3. SEO & Metadata
- Dynamic metadata generation via `generateMetadata` on slug routes.
- Base URL configured via `metadataBase: new URL(...)` pointing to `https://vimaljain.site`.
- Canonical URLs set on all indexable pages.

