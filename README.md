# Konabos AI Workflow Demo

Pre-warmed web workspace for live AI-assisted engineering demos, modeled on Konabos's production stack: **Bun**, **TanStack Start**, **React 19**, **Tailwind CSS v4**, **Vite 8**, **TypeScript 7**, **Oxlint**, and **`bun fmt`**.

## Quick start

```bash
bun install
bun run dev
```

The dev server starts on `http://localhost:3001`.

## Commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start TanStack Start + Vite dev server on port `3001` |
| `bun run check` | Run full local quality gate (`lint` → `typecheck` → `test` → `build`) |
| `bun run lint` | Run strict Oxlint (`--deny-warnings`) and `bun fmt --check` |
| `bun run format` | Format workspace files with `bun fmt` |
| `bun run typecheck` | Run TypeScript 7 type check (`bun check`) |
| `bun run test` | Run deterministic Bun unit tests |
| `bun run build` | Production SSR build via Vite + Nitro |
| `bun run preview` | Preview the production build locally |
| `bun run hooks:install` | Install idempotent local `pre-commit` and `pre-push` git hooks |

## Workspace layout

```text
.
├── AGENTS.md               # Impact-based context routing + Implementer/Verifier rules
├── BRIEF.md                # Demo product brief (read before building)
├── references/             # Visual and structural reference material
├── .agents/skills/         # Pinned local agent skills (wtk*, frontend-craft, impeccable, TanStack, Tailwind)
├── .claude/skills/         # Symlinks into .agents/skills/ for Claude Code discovery
├── skills-lock.json        # Pinned skill commits and hashes
├── scripts/                # Local git hooks and installer
├── src/
│   ├── lib/demo-meta.ts    # Shared demo site metadata helper
│   ├── routes/__root.tsx   # Document shell and 404 fallback
│   ├── routes/index.tsx    # Starter placeholder page
│   ├── router.tsx          # TanStack Router factory
│   └── styles.css          # Tailwind CSS v4 entry and base theme tokens
└── tests/
    └── smoke.test.ts       # Fast deterministic smoke tests
```

## Local git hooks

`bun install` runs `scripts/install-git-hooks.sh` automatically via `prepare` (or run `bun run hooks:install` manually):

- **`pre-commit`**: enforces `bun fmt --check` and `oxlint --deny-warnings`.
- **`pre-push`**: blocks direct pushes to `main`/`master` and runs `bun run check`.
