# CODE_STYLE.md — Styling & Design Tokens

## 1. Design System — "Build Log"
- **Colors:**
  - Ink (Background): `--ink #0F1417`
  - Paper (Text/Headings): `--paper #F6F4EF`
  - Signal (Accent/Highlight): `--signal #3DDC97`
  - Muted (Body/Meta): `--muted #6C7680`
- **Rules:**
  - Defined as CSS variables in `src/app/globals.css`.
  - Referenced via Tailwind classes (`bg-ink`, `text-paper`, `text-signal`, `text-muted`).
  - Never hardcode arbitrary hex values inside component markup.

## 2. Typography
- **Display Headings:** Fraunces (`font-display`)
- **Body Text:** Inter (`font-sans`)
- **Metadata, Tags, Status, Chips, & Diagrams:** JetBrains Mono (`font-mono`)

## 3. Motion & Animation
- Subtle hero load animation + smooth card hover-lift.
- Respect `prefers-reduced-motion` at all times.
- Staggered entry transitions via Framer Motion.

