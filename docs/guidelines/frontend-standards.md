# Guideline — Frontend & Engineering Craft Standards

Loaded on demand via `AGENTS.md` when designing, building, or verifying UI, responsive layouts, motion, accessibility, or SEO.

## Layout & Responsive Discipline

- **Desktop-first craft (`1440px`), mobile-safe derivation (`375px`):** Let curated desktop references lead typography scale, grid rhythm, and visual hierarchy; adapt cleanly to `375px` with zero horizontal overflow (`scrollWidth <= innerWidth`) and `>= 44px` interactive touch targets.
- **Anti-slop rule:** No generic SaaS card grids, low-contrast grey captions on dark backgrounds, fake metrics without context, or ungrounded gradient blobs. Follow the selected direction in `BRIEF.md` and extract/avoid notes in `references/README.md`.
- **UI primitives & icons:** Compose from the Base UI shadcn primitives in `src/components/ui/` (enforced by `@shadcn/lint` in `.oxlintrc.json`) and use `@phosphor-icons/react` (prefer `weight="light"` or `weight="duotone"` for futuristic craft—never add `lucide-react`).

## Semantic HTML, Accessibility & SEO

- **Landmarks & headings:** Use `<header>`, `<nav>`, `<main>`, `<section>` (with accessible headings), and `<footer>`; exactly one `<h1>`; no skipped heading levels.
- **WCAG AA:** Body text contrast `>= 4.5:1`; large headings and UI boundaries `>= 3:1`; visible `:focus-visible` outlines on every interactive control; working skip-to-content link; decorative SVGs marked `aria-hidden="true"`.
- **SEO & structured data:** Unique `<title>`, `<meta name="description">`, Open Graph / Twitter tags, and valid JSON-LD (`Organization` / `WebSite` for Konabos).

## Motion, GPU & Runtime Safety

- Honor `@media (prefers-reduced-motion: reduce)` by disabling or simplifying non-essential motion.
- Never ship unbounded `requestAnimationFrame` loops or unthrottled WebGL/canvas shaders that overheat mobile devices or trigger iOS memory pressure; prefer lightweight CSS/SVG geometry or tiered fallbacks (`full | light | static`).
- Zero console errors, zero uncaught exceptions, zero 404 assets, and zero broken anchor links (`#capabilities`, `#proof`, `#contact`).

## Verification Gate

- Run `bun run check` (`oxlint --deny-warnings`, `bun fmt --check`, TypeScript 7 `bun check`, `bun test`, `vite build`) and inspect the live app in a browser at both `1440px` and `375px`.
