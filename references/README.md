# Visual & Technical References

Before writing a single UI prompt, we curate **real-world, desktop-first futuristic homepage references** using **Ego Lite** (**Pinterest** + **Mobbin / Recent.design / Refero**; optional future bookmark for the team: `inspicado.com`) and drop screenshots or links here.

> **Desktop-first reference approach:** Curate `1440px` desktop compositions to anchor the hero hierarchy, grid cadence, and visual craft. The `375px` mobile layout is cleanly adapted and derived from the desktop direction while strictly honoring mobile performance and WCAG AA accessibility budgets.

## How to Use This Folder

1. **Drop screenshots** directly into `references/` with descriptive filenames (e.g. `ref-01-hero-grid.png`, `ref-02-telemetry-band.png`, `ref-03-footer-craft.png`).
2. **Log each reference** in the table below with both *what to extract* (layout rhythm, typographic scale, contrast discipline, interaction detail) and *what to avoid* (scroll-jacking, unreadable glassmorphism, unthrottled WebGL shaders that crash mobile).
3. **Point Orca variation agents** to `BRIEF.md` + `references/` so they synthesize the *principles* rather than cloning a single site.

---

## Reference Curation Log

| Reference | Source | What to extract / What to avoid |
| --- | --- | --- |
| `ref-01-hero-typography.png` *(placeholder — replace with Ego Lite capture)* | Pinterest / Recent.design | **Extract:** Monumental display type scale, hairline structural grid, crisp CTA hierarchy. **Avoid:** Low-contrast muted captions or overcrowded nav bars. |
| `ref-02-dark-telemetry.png` *(placeholder — replace with Ego Lite capture)* | Mobbin / Refero | **Extract:** High-contrast dark proof band with tabular metrics and clean border rhythm. **Avoid:** Heavy WebGL canvas loops without mobile budget caps or reduced-motion fallback. |
| `ref-03-light-swiss-grid.png` *(placeholder — replace with Ego Lite capture)* | Pinterest | **Extract:** Editorial negative space, sharp `01 / 02 / 03` pillar cadence, crisp light-surface elevation. **Avoid:** Generic SaaS drop shadows or pastel gradient blobs. |
| `ref-04-footer-architecture.png` *(placeholder — replace with Ego Lite capture)* | Refero / Konabos | **Extract:** Memorable brand-anchored footer with clean link architecture and graceful fallback craft. **Avoid:** Heavy interactive effects without `prefers-reduced-motion` or mobile degradation. |
| *(Add new reference file or URL)* | *(Pinterest / Mobbin / Recent.design / Refero)* | **Extract:** … **Avoid:** … |

---

## Curation Checklist (Pre-Prompt)

- [ ] 3–5 **desktop-first (`1440px`)** references captured via Ego Lite covering Hero, Comparison/Capabilities, Proof/Telemetry, and Footer (mobile `375px` layout derived cleanly during implementation).
- [ ] Every reference has a clear **Extract vs. Avoid** note (design *and* engineering tradeoffs).
- [ ] No copyrighted copy or proprietary client assets copied verbatim — extract patterns, rhythm, and craft only.
