# Speaker Notes — Harness-Driven AI Engineering (Live Demo · 30 min)

**Live Demo Target:** `Konabos Homepage — Futuristic Concept` (a forward-looking reimagining of `konabos.com` — an AI-native composable DXP / Kontent.ai & AI Engineering consultancy).  
**Visual Canvas:** `presentation.excalidraw` (7 horizontal `1360×820` frames — navigate smoothly frame by frame in Orca or zoom out to show the full end-to-end system).  
**Language:** 100% English (slides, prompts, UI copy, benchmark reports, and live walkthrough).

---

## Pre-Flight Checklist (10 min before going live)

- [ ] **Wispr Flow:** confirm **auto-mute is off** (and correct microphone is selected) so voice prompting works cleanly without cutting call audio.
- [ ] **Ego Lite:** open with curated futuristic desktop references (**Pinterest + Mobbin / Recent.design / Refero**) and ensure screenshots/notes are saved in `references/` and logged in `references/README.md`.
- [ ] **Excalidraw in Orca:** open `presentation.excalidraw`, frame cleanly on **Frame 01** (`01 — From One-Shot to Harness`), and test smooth panning from Frame 01 through Frame 07.
- [ ] **App & Gates:** confirm the local dev server is running (`http://localhost:3001`), ports are clear for parallel Orca worktrees, and run `bun run check` once before starting to verify a green baseline.
- [ ] **Screen Hygiene:** enable Do Not Disturb and bump terminal/editor font size for crisp screen-share legibility.

---

## Run of Show (30 minutes)

### `00:00 – 03:00` · Opening: The One-Shot Prompting Problem
- **Hook:** Everyone has generated a landing page in 30 seconds with one prompt — and 90% of them look like the same *AI slop*, break on mobile, and accumulate invisible tech debt.
- **Thesis:** When we ship real production work like `konabos.com`, the differentiator isn't a magic prompt — it's the **Harness** wrapped around the model (curated references, on-demand guidelines, pinned skills, deterministic gates, and independent verification).
- **What we're doing today:** In under 30 minutes, we'll build a futuristic concept of the **Konabos Homepage** live using the exact workflow we run in production — launching 3 standard harnesses in parallel via Orca while we walk through the architecture behind it.

### `03:00 – 06:00` · References First + `BRIEF.md` + On-Demand `AGENTS.md`
- Open `references/README.md` and show the **desktop-first (`1440px`)** references curated via **Ego Lite** (**Pinterest + Mobbin / Recent.design / Refero**; mention `inspicado.com` as an optional future bookmark).
  - **Key takeaway:** *References before prompts.* Desktop references lead the visual hierarchy and typographic cadence; the `375px` mobile layout is cleanly derived while preserving performance and accessibility budgets. We don't copy sites — we extract rhythm, craft, and explicitly document **what to avoid** (unbounded mobile shaders, scroll-jacking, unreadable glassmorphism).
- Open `BRIEF.md` (*Konabos Homepage — Futuristic Concept*) and `AGENTS.md`:
  - Show the **5 sections** and **observable budgets** (WCAG AA, `1440px` + `375px`, SEO/JSON-LD, `prefers-reduced-motion`, `bun run check`).
  - Point out how `AGENTS.md` stays lean and loads `docs/guidelines/live-demo-kickoff.md` and `docs/guidelines/frontend-standards.md` **on demand by impact**.

### `06:00 – 08:00` · Launch the Controlled 3-Harness Benchmark in Orca (`PROMPT.md`)
- Use **Prompt 1A** in `PROMPT.md` (or dictate via Wispr Flow) to dispatch **3 supervised Orca workers** in parallel — all using the **same visual direction, same references, and `effort: high`**:
  - `bench-codex-astra`: **Codex (`Astra 6.3`, `high`)** implements → clean-context Codex verifies → reports back.
  - `bench-agy-neon`: **Antigravity (`Gemini 4 Neon`, `high`)** implements → clean-context Antigravity verifies → reports back.
  - `bench-claude-fable`: **Claude Code (`Claude Fable 5.2`, `high`)** implements → clean-context Claude verifies → reports back.
- **Soundbite:** *"Never settle for attempt #1. Parallelism creates options and real apples-to-apples data; human taste curates the winner."*
- Because the workers run under Orca orchestration, each automatically logs `benchmark/<harness>-run.md` and reports back to the orchestrator to compile `benchmark/SUMMARY.md` while we switch to `presentation.excalidraw`.

### `08:00 – 18:00` · Walkthrough of Frames 01–06 in `presentation.excalidraw` *(while workers build)*

- **Frame 01 (`08:00 – 09:30`) — From One-Shot to Harness**
  - Contrast the red column (*One-Shot*) vs. the blue column (*Harness-Driven Delivery* from `konabos.com`).
  - Land on the bottom dark banner: **"Trust the harness, not luck."**

- **Frame 02 (`09:30 – 11:30`) — Guidelines & The Continuous Harness Loop**
  - Highlight the real frontend pain: *"You fix a UI bug in Session 1, open Session 2 with a fresh agent, and it repeats the exact same mistake."*
  - Walk the clockwise loop: **Recurring Mistake → Project Guideline (`docs/guidelines/*`, `DESIGN.md`) → Indexed in `AGENTS.md` (*Select context by impact*) → Auto-verified by `wtk` on every future PR.**
  - **Memorable hook ("Forgetting is a feature" — Rodrigo Branas):** Draw the parallel between the human brain, computer memory hierarchy (CPU registers → cache → RAM → disk: faster always means smaller and more expensive), and **neural networks / Transformers**. Treat LLM context like **RAM, not a hard drive**: self-attention scales **quadratically** ($O(n^2)$) and **context rot** degrades reasoning well before hitting the max window. That's *why* `AGENTS.md` loads guidelines **on demand by impact** instead of dumping everything into every prompt.
  - Highlight the right-hand panel: **Pinned Skill Stack** (`wtk`, `frontend-craft`, `impeccable`, `TanStack Start + Tailwind v4`) + the dark **`FORGETTING IS A FEATURE`** callout.

- **Frame 03 (`11:30 – 13:30`) — Frontier Models & Workflow Toolkit (`wtk`)**
  - Contrast: weak models needed brittle step-by-step micro-specs that burned tokens and broke on the first surprise. With frontier models, we freeze only a **short observable contract** (`wtk-discover` → `wtk-lean / wtk-plan`), locking **hard-to-reverse decisions (`Decided`) and budgets** while leaving reversible implementation code free for the builder.
  - Spotlight **`wtk-plan-review` (Adversarial Plan Review):** before writing 1 line of code, a fresh non-author reviewer — ideally from **another model family** (e.g., Astra attacking a Neon/Claude plan) — tries to break the plan, catching architectural holes and failure modes while fixing them is still *"an edit to a paragraph."*

- **Frame 04 (`13:30 – 15:30`) — Deterministic Gates, `frontend-craft` & Real Engineering**
  - **Deterministic Layer (0 LLM Tokens):** `oxlint --deny-warnings` → `bun fmt --check` → `TypeScript 7` (`bun check / tsgo`) → `bun test` → `pre-push` hook blocking direct pushes to `main`. *"Don't burn frontier model intelligence reviewing semicolons."*
  - **`frontend-craft` skill:** codifies frontend domain rigor (hierarchy, `1440px`/`375px`, WCAG AA, semantic HTML, SEO/JSON-LD, live browser visual inspection) paired with `wtk` so UI never falls back to generic LLM defaults.
  - **Real Case — `konabos.com` Footer (`gpu-effects.ts`):** show that visual craft (`footer-waves` + `glass-lens`) is real systems engineering, not blind copy-paste: pre-paint 3-tier selector (`full | light | static`), mobile GPU cap (`0.8 MP / 30 fps`), 80-thread static WebP fallback, 5-second iOS Jetsam crash-guard, explicit `Lite mode` toggle, and `prefers-reduced-motion` support.

- **Frame 05 (`15:30 – 17:00`) — Verifier vs. Deep Review (`wtk-deep-review`)**
  - Walk the top pipeline: `Implementer → Verifier → Deep Review → Verdict`.
  - Make the distinction razor-sharp:
    - **Verifier Subagent (*outside-in — "Did we build what we agreed on?"*):** fresh non-author session proves the contract (`BRIEF.md` / `plan.md`), checks `1440px` & `375px` live UI, accessibility, clean console, and `bun run check`. Even stronger when **cross-model** (e.g., Astra × Fable/Opus/Neon) to cut *correlated blind spots*.
    - **Deep Review / `wtk-deep-review` (*inside-out — "Is every line of the diff safe and compliant?"*):** runs *only after* Verifier passes; fresh non-author / cross-model reviewers audit **every changed hunk line + every bound guideline**, skip linter/formatter noise, require **causal proof** (`Premise → Path → Verdict`), and emit a deterministic verdict: **`SHIP`**, **`FIX_BEFORE_SHIP`**, or **`REWORK`**.
  - **One-liner:** *"The **Verifier** proves **what** we shipped against the contract; **Deep Review** audits **how** we wrote it, line by line against our guidelines, with causal proof before `SHIP`."*

- **Frame 06 (`17:00 – 18:00`) — Orca Live Flow**
  - Quick zoom-out to show the full journey, then land on Frame 06 as the live transition back to our Orca workers and `benchmark/SUMMARY.md`!

### `18:00 – 22:00` · Live Benchmark Review & Human Curation
- Open `benchmark/SUMMARY.md` (automatically compiled by the orchestrator when all 3 harnesses reported back) and open the 3 live previews side by side (**Codex Astra 6.3** vs. **Antigravity Gemini 4 Neon** vs. **Claude Code Fable 5.2**, all on the same spec & references at `effort: high`).
- Review out loud like a Tech Lead / Design Engineer:
  - Compare speed, retries, `bun run check` cleanliness, and token/context footprint in `benchmark/SUMMARY.md`.
  - Evaluate craft visually: which **Hero** owns the screen? Which **typographic hierarchy & contrast** feels genuinely Konabos? Which **Proof & Telemetry** band has real engineering credibility?
- Make an explicit **cherry-pick / winner call** (e.g., *"Keep the Hero & telemetry craft from Build B, pull the sharper 3-pillar layout from Build C"*).

### `22:00 – 26:00` · Consolidation + `frontend-craft` + Final Independent Gate
- Run **Prompt 2** from `PROMPT.md` to consolidate the curated winner/cherry-picks into a clean feature branch and execute a full **`frontend-craft`** pass (`1440px`/`375px`, WCAG AA, SEO/JSON-LD, `prefers-reduced-motion`).
- Run **Prompt 3** from `PROMPT.md` in a fresh non-author cross-model session to run **Verifier → `wtk-deep-review`** (`Premise → Path → Verdict` → `SHIP`).
- Show `bun run check` 100% green in the terminal and the final polished preview in desktop and mobile viewports.

### `26:00 – 30:00` · Frame 07 (Start Monday) + Q&A
- Return to **Frame 07** (`07 — AI Engineering Best Practices · Start Monday`) and walk through the 6 habits any team can adopt next week without building a custom platform.
- Close on the dark context-hygiene banner (**"Forgetting is a feature." — Treat Context Like RAM, Not a Hard Drive**): recommend **auto-compacting around ~400k** (`autoCompactWindow: 400000` in Claude Code, `model_auto_compact_token_limit = 400000` in Codex — even on 1M context windows), running `/compact` between phases in Antigravity/CLI with context indicators enabled, and isolating work in clean subagents.
- Open for Q&A!

---

## Plan B (If Wi-Fi or an API Slows Down Live)
- If 1 of the 3 benchmark workers lags behind, compare the first 2 that report back immediately — the *controlled benchmark + human curation* lesson lands just as strongly with 2 harnesses.
- If short on time at the end, run the focused `Verifier` check (`bun run check` + quick `1440px`/`375px` browser verification) and walk through the `wtk-deep-review` output highlighting `Premise → Path → Verdict` and the deterministic `SHIP` verdict.
