# Konabos AI Workflow Demo

Pre-warmed sandbox for live workflow demonstrations. Project documents own decisions; pinned skills supply repeatable procedures.

## Select context by impact

Before planning, building, reviewing or verifying, read the sources in **every matching row**. Select by what changes for visitors or operators, not by file extension. Reassess when scope changes.

Project sources own product and design decisions. Skills supply procedures, not policy or permission. If required guidance is missing or conflicts, cite the gap and pause only the dependent work. Missing proof leaves the outcome unverified.

| Task | Read first | What to check |
| --- | --- | --- |
| Live demo kickoff, Orca variations, multi-harness dispatch | [Live Demo Kickoff](docs/guidelines/live-demo-kickoff.md), [Brief](BRIEF.md), and [References](references/) | Run pre-flight reference check, ask only missing decisions in one short turn, enforce clean-context verification, and guide the next Frame 06 stage. |
| Product scope, audience, messaging, new pages or variations | [Brief](BRIEF.md) | Match the target audience, value proposition, core sections, and explicit constraints. Flag any unstated assumption before inventing claims. |
| Visual direction, typography, layout rhythm, brand references | [Brief](BRIEF.md) and [References](references/) | Ground layout, hierarchy, palette, and component craft in the provided references rather than generic defaults. |
| UI, responsive layout, forms, accessibility, motion, SEO | [Brief](BRIEF.md), [Frontend Standards](docs/guidelines/frontend-standards.md), [frontend-craft](.agents/skills/frontend-craft/SKILL.md), and [impeccable](.agents/skills/impeccable/SKILL.md) | Check `1440px` desktop and `375px` mobile widths in a live browser, keyboard focus, WCAG AA contrast, JSON-LD, and `prefers-reduced-motion`. |
| Routes, SSR, loaders, Tailwind styling | [start-core](.agents/skills/start-core/SKILL.md), [react-start](.agents/skills/react-start/SKILL.md), [router-core](.agents/skills/router-core/SKILL.md), and [tailwindcss](.agents/skills/tailwindcss/SKILL.md) | Keep route files clean, type-safe, and aligned with TanStack Start and Tailwind v4 conventions. |
| Repo gates, formatting, linting, hooks, build | [Package scripts](package.json) and [README](README.md) | Run `bun run check` (`lint` + `typecheck` + `test` + `build`) and keep local git hooks intact. |

## Choose the procedure

Before defining acceptance criteria or checks, read `.agents/skills/<name>/SKILL.md` for each matching responsibility below. Follow only the references needed for the current phase. Use the [pinned versions](skills-lock.json).

- **Features, fixes, and workflow orchestration:** start with [wtk](.agents/skills/wtk/SKILL.md) (`wtk-discover`, `wtk-plan`, `wtk-implement`, `wtk-qa`, `wtk-deep-review`).
- **UI craft and visual polish:** `frontend-craft` for implementation and verification checks; `impeccable` for visual design, hierarchy, and UX critique. Use `ui-ux-pro-max` as a reference catalog, not a substitute for the brief.
- **Framework work:** `start-core` and `react-start` for TanStack Start; `router-core` for routes and loaders; `tailwindcss` for Tailwind CSS v4.

## Handoff and verification (Implementer vs. Verifier)

Separation of duties keeps execution fast and quality honest: the agent that writes the code does not grade its own homework.

- **Implementer:**
  - Read all matching rows in the impact table and carry requirements from [BRIEF.md](BRIEF.md) into concrete acceptance criteria.
  - Make the smallest complete change that satisfies the brief. Run focused local checks (`bun run lint`, `bun run typecheck`, `bun run test`, `bun run build`) before handing off.
  - Hand off a compact summary: original request, scope and changed files, sources/skills applied, expected user-visible outcomes, commands run with results, and any open decisions or caveats.
- **Verifier:**
  - Start from the original request, [BRIEF.md](BRIEF.md), and [references/](references/)—not just the Implementer's checklist.
  - Independently match actual changes against the impact table and flag omitted requirements even when automated checks pass.
  - Run deterministic proof (`bun run check`) plus live browser inspection across mobile and desktop viewports for UI changes. Report exact commands, observed results, and anything left unverified.
- **Delivery discipline:** work on short-lived branches (`feat/...`, `fix/...`), never push directly to `main`, and let pre-commit / pre-push hooks enforce formatting, Oxlint, typecheck, tests, and production builds.
