# Live Demo Prompts — Konabos Homepage (Futuristic Concept)

Quick-reference prompts (all English) to copy, dictate via Wispr Flow, or reference (`@PROMPT.md`) during the live demo without missing any stage of **Frame 06 (`References → Parallel Benchmark → Curate → Craft → Verifier → Deep Review → Ship`)**.

> **Fail-safe:** `AGENTS.md` routes live demo prompts to `docs/guidelines/live-demo-kickoff.md` on demand, so even a 1-sentence kickoff automatically checks `BRIEF.md` + `references/` and asks only what is missing before writing code.

---

## 0. Fast Kickoff (Triggers the Pre-Flight Gate)

```text
Follow AGENTS.md and docs/guidelines/live-demo-kickoff.md for the Konabos Homepage live demo (all outputs in English).
Check BRIEF.md and references/ first. Ask only the missing decisions in one short turn, then proceed.
```

---

## 1A. Controlled 3-Harness Benchmark (Same Reference, Same Spec, `effort: high`, Auto-Report to Orchestrator)

Apple-to-apple comparison across the **3 standard harnesses** building the **exact same target** from the **same `BRIEF.md` direction and same `references/`**, all pinned to **`effort: high`**, supervised through the **`orchestration` skill** so every worker automatically reports back to the orchestrator and produces a unified side-by-side benchmark table without manual prompting:

- **Worktree A (`bench-codex-astra`):** **Codex (`Astra 6.3`, `effort: high`)** implements → reports back → orchestrator dispatches clean-context **Codex (`Astra 6.3`, `effort: high`)** verifier → reports back.
- **Worktree B (`bench-agy-neon`):** **Antigravity (`Gemini 4 Neon`, `effort: high`)** implements → reports back → orchestrator dispatches clean-context **Antigravity (`Gemini 4 Neon`, `effort: high`)** verifier → reports back.
- **Worktree C (`bench-claude-fable`):** **Claude Code (`Claude Fable 5.2`, `effort: high`)** implements → reports back → orchestrator dispatches clean-context **Claude Code (`Claude Fable 5.2`, `effort: high`)** verifier → reports back.

### Orchestrator Prompt (Supervised Orca Workers + Automatic Benchmark Compilation)

```text
Follow AGENTS.md, BRIEF.md, references/, docs/guidelines/frontend-standards.md, and the `orchestration` skill (supervised Orca workers that report back—NOT fire-and-forget handoffs). Keep all UI copy, logs, and reports strictly in English.

Run a controlled apple-to-apple benchmark across the 3 standard harnesses using the EXACT SAME visual direction from BRIEF.md (confirm which single direction—e.g. Direction A—if not stated yet) and the EXACT SAME references in `references/`. All 3 runs use `effort: high`:

1. Worktree `bench-codex-astra` (--no-parent) -> Codex (Astra 6.3, effort: high)
2. Worktree `bench-agy-neon` (--no-parent) -> Antigravity (Gemini 4 Neon, effort: high)
3. Worktree `bench-claude-fable` (--no-parent) -> Claude Code (Claude Fable 5.2, effort: high)

Shared contract for EVERY dispatched implementer:
- Read AGENTS.md, BRIEF.md, references/, and docs/guidelines/frontend-standards.md.
- Build the exact same Konabos Homepage — Futuristic Concept (all 5 sections, 1440px desktop-first -> 375px mobile, WCAG AA, SEO + JSON-LD, prefers-reduced-motion) grounded in the same references, in English.
- Run `bun run check` until green.
- Save a structured benchmark log at `benchmark/<harness>-run.md` containing:
  1. Harness, exact model ID, effort (`high`), branch, and session/chat ID (if exposed)
  2. Start/end UTC timestamps (`date -u`) and wall-clock duration
  3. Progress timeline (milestones, files changed, retries/fixes needed)
  4. Exact `bun run check` result and timing
  5. Token usage, context %, cache hits, and cost (record exact figures if exposed by the harness/CLI; NEVER fabricate estimates—mark `Capture from /usage or /context` if unavailable in-turn)
- On completion, report back to the orchestrator automatically (`worker_done`) with the structured metrics and path to `benchmark/<harness>-run.md`.

Orchestrator loop (automatic—do NOT wait for me to ask):
- Supervise all 3 workers until each implementer finishes and reports back.
- As each implementer completes, automatically dispatch a fresh clean-context Verifier from the SAME harness/model (`effort: high`) in that worktree (Codex verifies A, Antigravity verifies B, Claude Code verifies C) to verify BRIEF.md + docs/guidelines/frontend-standards.md + 1440px/375px live browser inspection + `bun run check`, append `## Verification (Clean Context)` (timestamps, findings, PASS/FAIL, telemetry) to `benchmark/<harness>-run.md`, and report back via `worker_done`.
- Once all 3 Verifiers report back, automatically aggregate all results into `benchmark/SUMMARY.md` with a side-by-side comparison table (Harness/Model, Impl Duration, Verify Duration, Retries, `bun run check`, Verifier PASS/FAIL & Findings, Token/Context/Cost Telemetry, Preview Branch) and present the final benchmark report immediately.
```

---

## 1B. Cross-Model Orchestration via Orca (`orchestration` skill — Implementer + Cross-Family Reviewer)

Use this when running a single orchestrated flow (e.g., starting in **Codex**) where one family implements in a clean worktree and another family runs independent verification + `wtk-deep-review`, automatically reporting back to the orchestrator:

```text
Follow AGENTS.md, BRIEF.md, references/, docs/guidelines/frontend-standards.md, and the `orchestration` skill (all outputs in English, all runs at `effort: high`).

1. Create an isolated worktree (`feat/konabos-futuristic-home`, --no-parent) and dispatch Antigravity (Gemini 4 Neon, effort: high) to implement the Konabos Homepage — Futuristic Concept grounded in BRIEF.md + references/, run `bun run check`, write timestamps/progress/telemetry to `benchmark/cross-model-run.md`, and report back on completion.
2. Automatically on implementer completion (without waiting for me to ask), dispatch a fresh clean-context Claude Code (Claude Fable 5.2 or Opus 5.5, effort: high) worker in the same worktree to run:
   - Stage A: Independent Verifier against BRIEF.md, docs/guidelines/frontend-standards.md, 1440px/375px live browser inspection, and `bun run check`.
   - Stage B: `wtk-deep-review` across every changed hunk and bound guideline with causal proof (`Premise -> Path -> Verdict`) and deterministic verdict (`SHIP` / `FIX_BEFORE_SHIP` / `REWORK`).
   - Append findings and telemetry to `benchmark/cross-model-run.md` and report back to the orchestrator.
3. Present the consolidated benchmark & verdict report automatically once both stages complete.
```

---

## 2. Human Curation + Consolidation + `frontend-craft` Pass

Use after comparing the 3 benchmark builds side by side in the browser alongside `benchmark/SUMMARY.md`:

```text
Compare the builds from `bench-codex-astra`, `bench-agy-neon`, and `bench-claude-fable` (and `benchmark/SUMMARY.md`) and consolidate our curated winner / cherry-picks into a clean feature branch (all UI copy in English):
- Keep the strongest Hero & visual craft from [Codex / Antigravity / Claude]
- Keep the clearest 3-Pillar Architecture (`#capabilities`) from [Codex / Antigravity / Claude]
- Keep the sharpest Engineering Proof (`#proof`) + Footer from [Codex / Antigravity / Claude]

Follow docs/guidelines/frontend-standards.md and `frontend-craft`: verify semantic landmarks, single h1, WCAG AA contrast, focus rings, skip link, 1440px desktop & 375px mobile layout (zero horizontal overflow), SEO + JSON-LD, and `prefers-reduced-motion`. Fix any gaps and run `bun run check`.
```

---

## 3. Final Independent Gate (Verifier → `wtk-deep-review` → `bun run check`)

Run in a fresh non-author session (ideally another model family than the consolidator):

```text
Act as a fresh non-author Verifier and Deep Reviewer (do not edit code; keep all output in English).
1. Verifier (Stage A): Prove every criterion in BRIEF.md and docs/guidelines/frontend-standards.md (all 5 sections, WCAG AA, keyboard focus, 1440px & 375px live browser check, SEO/JSON-LD, prefers-reduced-motion, zero console errors, `bun run check`).
2. Deep Review (Stage B, after Verifier passes): Run `wtk-deep-review` across every changed hunk line and every bound guideline in AGENTS.md / docs/guidelines/*. Skip linter/formatter noise; give causal proof (`Premise -> Path -> Verdict`) for any finding; end with `SHIP`, `FIX_BEFORE_SHIP`, or `REWORK`.
```
