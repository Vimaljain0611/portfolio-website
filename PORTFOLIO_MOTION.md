# Portfolio — Motion & Animation Addendum

Same principle as the design system: **one signature moment, everything else quiet.** Too much motion is what makes a portfolio feel AI-generated and cheap. Below are dev/IT-themed animation ideas mapped to where they belong — pick the hero one as your signature, use the rest sparingly.

---

## 1. Hero — the signature moment (pick ONE)

Your hero already has the mono status line. Animate *that*, not the whole page:

**Option A — Terminal boot sequence (recommended, fits "Build Log" concept best):**
On load, the status line types itself out character-by-character like a terminal command, then the blinking cursor stays as a permanent accent next to the status dot.
`status: open to work · based in Mumbai_` ← trailing cursor blinks forever, mono font.

**Option B — Compile/build progress:**
A thin progress bar animates left-to-right once on load (like a CI build running), then resolves into a small `✓ build passed` tag next to your name/status — playful, on-theme, over in under a second.

**Option C — Git-log reveal:**
Your name/role/status lines fade/slide in one at a time, top to bottom, each preceded by a mono-font hash like a commit log (`a3f21c` `9b0e4d`) — ties to the "Build Log" name directly.

Pick one. Don't combine them — that's the "spend your boldness in one place" rule.

---

## 2. Scroll-triggered reveals (subtle, used everywhere else)

- Sections fade + rise slightly (12–16px) as they enter viewport — standard, restrained, don't overdo the distance or duration (~400ms, ease-out).
- Experience/Project **filter chips**: when a filter is clicked, non-matching cards fade out and matching ones fade/rise in — feels responsive, not jarring (no card should "jump" or reflow harshly).

## 3. Micro-interactions (hover/focus — these carry most of the "attractive" feeling)

- **Project/Experience cards:** subtle lift (`translateY(-4px)`) + border color shift from `--muted` to `--signal` on hover. That's it — no rotation, no scale-bounce.
- **Tech-stack chips:** on hover, background fills briefly with a low-opacity `--signal` tint — like a tag "lighting up."
- **Links/buttons:** an underline that draws left-to-right on hover (`transform: scaleX`), not a color-only swap — reads more deliberate.
- **Status dot in the hero:** slow pulse (2–3s ease-in-out loop, opacity 0.6→1), always on, very subtle — implies "live," not distracting.

## 4. Ambient/background detail (optional, use at most one)

Pick zero or one of these — don't stack them on top of the hero animation:
- A faint animated grid or dot-matrix background in the hero, barely visible, slow drift — evokes a schematic/blueprint feel without being loud.
- A very subtle scanline/CRT flicker limited to just the status-line element (not the whole page) — only if you want a slightly retro-terminal edge; skip if you want it to feel more modern/clean.

---

## 5. Non-negotiables

- **`prefers-reduced-motion: reduce`** must disable all animation (instant states, no transitions) — accessibility floor, not optional.
- Nothing loops aggressively or draws the eye away from content once the load sequence finishes — the pulse and hover states are the only "forever" animations, and both are subtle.
- Animate with CSS transitions/keyframes or Framer Motion — don't reach for anything heavier for a portfolio site.

---

## 6. Follow-up prompt to paste into Antigravity

```
Continuing the same project. Add motion following these rules — keep it
restrained, this is the one place to spend visual boldness, everything else
stays quiet:

1. HERO signature animation (pick this ONE approach): the mono status line
   types itself out character-by-character on page load like a terminal
   command, then leaves a permanently blinking cursor at the end next to the
   existing status dot. Use CSS keyframes or Framer Motion, ~1.5–2s to
   complete the typing, natural monospace character timing (not perfectly
   even).

2. Scroll reveals: sections fade in + rise ~12px as they enter viewport,
   ~400ms ease-out, using IntersectionObserver or Framer Motion's
   whileInView.

3. Filter chips (Experience/Projects): when a category filter is clicked,
   non-matching cards fade out and matching cards fade/rise in — no layout
   jump.

4. Card hover: translateY(-4px) lift + border color transition from --muted
   to --signal, ~200ms.

5. Chip hover: background fill transition to a low-opacity --signal tint.

6. Link/button hover: underline draws left-to-right via scaleX transform,
   not a color-only change.

7. Hero status dot: continuous slow pulse, opacity 0.6→1, 2.5s ease-in-out
   loop.

8. Wrap ALL of the above in a check for prefers-reduced-motion: reduce —
   when set, skip straight to final states with no transitions or loops.

Do not add any other animations beyond this list — keep everything besides
the hero typing effect subtle and functional, not decorative.
```
