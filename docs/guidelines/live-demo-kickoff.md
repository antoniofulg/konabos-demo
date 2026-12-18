# Guideline — Live Demo Kickoff & Orca Variations Gate

Loaded on demand via `AGENTS.md` when kicking off the demo, running parallel benchmarks, or orchestrating multi-harness workers in Orca.

## 0. Language Rule

All presentation deliverables—UI copy, HTML metadata, benchmark logs, verification reports, and summaries—must be written in **English**.

## 1. Pre-Flight Check (Before Writing Code or Spawning Worktrees)

1. Read `BRIEF.md` and `references/README.md`.
2. Check whether real visual reference images (`.png`, `.jpg`, `.webp`) exist inside `references/` or were attached/linked in the user prompt.
3. Read `PROMPT.md` if the user referenced it or asked to run the live demo playbook.

## 2. Ask Only What Is Missing (Single Short Turn, Max 4 Questions)

Never re-ask what the user already stated. Pause and ask only the missing items:

- **References missing:** If `references/` has no real screenshots yet and none were provided in the prompt, ask whether to capture via Ego Lite now, paste prints/URLs, or proceed from `BRIEF.md` + `references/README.md` notes.
- **Execution mode & target:** If unstated, ask whether to build one branch here or run a controlled 3-harness benchmark in isolated Orca worktrees using the **same** `BRIEF.md` direction and **same** `references/` at `effort: high` (or, only if requested, distinct creative directions).
- **Harness / model pairing:** If unstated, ask whether to run:
  - **Controlled 3-harness benchmark (same spec & refs, mirrored clean-context verify, `effort: high`):** Codex (`Astra 6.3`) implements & verifies A; Antigravity (`Gemini 4 Neon`) implements & verifies B; Claude Code (`Claude Fable 5.2`) implements & verifies C — each saving timestamps, progress, check logs, and real token/context telemetry in `benchmark/<harness>-run.md` (never fabricating token counts); or
  - **Cross-model pairing via Orca orchestration:** one model/harness implements (e.g., Gemini 4 Neon `high`) and another family reviews/verifies (e.g., Claude Fable 5.2 / Opus 5.5 `high` or Astra 6.3 `high`).
- **Contract confirmation:** Only ask if the user requested changes outside the 5 sections and budgets in `BRIEF.md`.

**Zero-friction rule:** If references are already present (or explicitly skipped) **and** the user already specified the direction and harness mode, skip questions, confirm the bound contract in 3 lines, and start immediately.

## 3. Supervised Orchestration & Automatic Benchmark Callback

- Use the **`orchestration` skill** (supervised Orca workers with task tracking and `worker_done` callbacks) whenever workers must return results—never use fire-and-forget handoffs for benchmark runs.
- Each benchmark run executes in an isolated Orca worktree (`--no-parent`) so branches and dev servers stay independent.
- Verification always starts in a **fresh, clean context**—never let the implementation thread grade its own work.
- Every worker reports back to the orchestrator automatically upon completion; the orchestrator automatically chains clean-context verification, aggregates all `benchmark/<harness>-run.md` files into `benchmark/SUMMARY.md`, and presents the final comparison without waiting to be asked.
- Never push directly to `main`; keep local hooks (`pre-commit`, `pre-push`) intact.

## 4. Guided Stage Handoff (Frame 06 Flow)

When a stage completes, report concise proof and point directly to the next stage:
`1. References + Brief` → `2. Parallel Orca Benchmark` → `3. Human Curation + Benchmark Summary` → `4. Consolidation + frontend-craft` → `5. Independent Verifier` → `6. wtk-deep-review (SHIP / FIX_BEFORE_SHIP / REWORK)` → `7. bun run check`.
