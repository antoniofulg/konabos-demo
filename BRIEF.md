# BRIEF — Konabos Homepage (Futuristic Concept)

## Objective & Audience

Design and build a bold, futuristic concept homepage for **Konabos (`konabos.com`)** — an AI-native digital experience consultancy specializing in **Kontent.ai**, composable DXP architectures, and production **AI engineering**.

- **Primary Audience:** Enterprise engineering leaders (CTOs, VPs of Engineering), Digital Experience architects, and enterprise MarTech leaders evaluating a partner to modernize legacy CMS stacks and adopt reliable, harness-driven AI engineering.
- **Core Message:** Konabos bridges enterprise composable DXP mastery with disciplined, harness-driven AI engineering — shipping flagship digital platforms that feel ahead of their time without sacrificing performance, accessibility, or maintainability.
- **Scope:** Single, high-craft landing page (`/`). No fake backend or multi-page bloat; every visible control and anchor must work cleanly.

---

## Page Architecture (5 Sections)

1. **Hero + Primary CTA**
   - Bold, unmistakable futuristic positioning for Konabos as an AI-native DXP & engineering consultancy.
   - Concise value proposition (2 lines max) explaining *composable DXP (Kontent.ai) + harness-driven AI engineering*.
   - **Primary CTA:** `Architect Your Platform` (or `Start an Architecture Review`) linking to `#contact`.
   - **Secondary CTA:** `Explore Capabilities` linking to `#capabilities`.
   - Crisp ambient/architectural visual treatment (CSS/SVG precision geometry, subtle grid or light refraction — zero heavy unthrottled WebGL).

2. **The Inflection Point (Why Legacy Delivery Breaks)**
   - Sharp contrast between **Legacy / One-Shot Delivery** (monolithic CMS drag, fragile AI prototypes, generic templates, regressions across releases) and **Konabos AI-Native Delivery** (composable content models, deterministic quality gates, reusable engineering harnesses, continuous verification).
   - Scannable comparison layout — high signal, low prose.

3. **3-Pillar Architecture (`#capabilities`)**
   - **Pillar 01 — Composable DXP & Kontent.ai:** Multi-region headless content architectures, migrations from legacy monoliths, editorial workflows built for scale.
   - **Pillar 02 — Production AI Engineering & Harnesses:** Agentic delivery pipelines, deterministic verification gates, codified team guidelines, and custom AI integrations.
   - **Pillar 03 — High-Craft Frontend & Performance Systems:** Sub-second SSR/edge delivery, WCAG AA accessibility, SEO & structured data, adaptive device-aware motion.

4. **Engineering Proof & Telemetry (`#proof`)**
   - Concrete architectural signals that prove engineering depth rather than marketing fluff:
     - Adaptive pre-paint device tiers (`full | light | static`) with mobile GPU budgets and reduced-motion fallbacks.
     - Zero-token deterministic gates (`oxlint`, formatting, TypeScript strict checks, automated tests, branch protection).
     - Multi-stage independent verification (`Verifier` contract proof + causal `Deep Review` against project guidelines).
     - Enterprise Kontent.ai & composable delivery track record.

5. **Final CTA (`#contact`) + Lightweight Futuristic Footer**
   - High-clarity conversion band inviting engineering and digital leaders to schedule an architecture session with Konabos (interactive link/mailto or clean accessible contact action — no broken form submission).
   - Structured footer with Konabos brand mark/wordmark, section anchor navigation, accessibility/motion note, and copyright.

---

## Variation Directions (Parallel Orca Worktrees)

Consult the curated **desktop-first** visual references in `references/` (captured from **Pinterest** and **Mobbin / Recent.design / Refero** — with `inspicado.com` also worth bookmarking as an optional future reference) alongside these 3 distinct directions when fanning out parallel branches in Orca. Let the **`1440px` desktop composition** lead the visual direction and craft, then cleanly adapt/derive the **`375px` mobile layout** from it without breaking mobile performance or accessibility budgets.

### Direction A — Orbital Precision (Dark Spatial Editorial)
- **Palette:** Deep obsidian (`#05070d`) and carbon slate (`#0d1321`) surfaces, luminous off-white ink (`#f8fafc`), precision Konabos cobalt (`#3b82f6`) and subtle cyan telemetry hairlines (`#38bdf8`).
- **Aesthetic:** Aerospace instrument panel meets luxury technical editorial — 1px structural grid lines, tabular monospace metadata badges, crisp high-contrast display typography, surgical glow restraint.
- **Avoid:** Muddy purple neon clichés, low-contrast grey text on dark backgrounds, distracting floating particle clutter.

### Direction B — Neo-Swiss Luminance (High-Contrast Light Futuristic)
- **Palette:** Crisp laboratory alabaster (`#f8fafc` / `#ffffff`), jet-black ink (`#090d16`), cool architectural slate borders (`#cbd5e1`), electric cobalt (`#2563eb`) primary accent.
- **Aesthetic:** Future-forward Swiss modernism — monumental tight-tracked display headlines, stark negative space, hairline index numbering (`01 / 02 / 03`), crisp bento/editorial asymmetry.
- **Avoid:** Generic SaaS pastel cards, bloated drop shadows, corporate stock-agency flatness.

### Direction C — Kinetic Glass & Data Grid (Hybrid Daylight-to-Deep-Space)
- **Palette:** Opens in high-contrast bright architectural light for instant executive clarity, then transitions cleanly into deep-space dark telemetry bands for the Engineering Proof & Final CTA sections.
- **Aesthetic:** Tactile translucent glass surfaces (`backdrop-filter` with clean opaque fallbacks), layered geometric framing, rhythmic light/dark section pacing that elevates scannability.
- **Avoid:** Unreadable text over translucent backgrounds, heavy blur animations that lag on mobile.

---

## Observable Acceptance Criteria & Budgets

Every consolidated build must satisfy **all** criteria below before shipping:

- **Semantic HTML & Landmarks:** Proper `<header>`, `<nav>`, `<main>`, `<section>` (with accessible headings), and `<footer>`; exactly one `<h1>`; sequential heading hierarchy without skipped levels.
- **Accessibility (WCAG AA):**
  - Body text contrast `>= 4.5:1`; large headings and UI boundaries `>= 3:1`.
  - Visible `:focus-visible` outlines on every link and button; logical keyboard tab order; working skip-to-content link.
  - Decorative SVGs/graphics marked `aria-hidden="true"`.
- **Responsive Geometry (Desktop-First References → Mobile-Safe Execution):** Visual composition is driven **desktop-first (`1440px`)** from the curated references and cleanly adapted to **`375px` (mobile)** with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), legible touch targets (`>= 44px`), preserved mobile performance budgets, and clean vertical rhythm.
- **SEO & Structured Data:**
  - Unique, descriptive `<title>` and `<meta name="description">`.
  - Open Graph (`og:title`, `og:description`, `og:type`) and Twitter card meta tags.
  - Valid JSON-LD (`Organization` and/or `WebSite` schema for Konabos).
- **Motion & Performance Discipline:**
  - Honors `@media (prefers-reduced-motion: reduce)` by disabling or simplifying non-essential transitions and ambient motion.
  - Zero unbounded `requestAnimationFrame` / heavy WebGL loops that degrade mobile battery or frame rate.
- **Runtime Hygiene:** Zero browser console errors, zero uncaught exceptions, zero 404 assets or broken internal anchors.
- **Deterministic Quality Gate:** `bun run check` exits `0` (`oxlint --deny-warnings`, formatter check, TypeScript typecheck, and tests all green).
