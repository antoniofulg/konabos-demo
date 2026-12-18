import { createFileRoute } from "@tanstack/react-router"

import { DEMO_SITE, formatPageTitle } from "#/lib/demo-meta"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: formatPageTitle() }],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-site flex-col justify-between px-6 py-12 md:px-10 md:py-16">
      <header className="flex items-center justify-between border-b border-line pb-6">
        <span className="font-mono text-xs tracking-widest text-mute uppercase">
          Konabos · Live Demo Harness
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-ink">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal" />
          {DEMO_SITE.status}
        </span>
      </header>

      <section className="my-16 max-w-3xl">
        <h1 className="text-4xl font-medium tracking-tight text-balance text-ink sm:text-5xl">
          {DEMO_SITE.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
          {DEMO_SITE.tagline} Dependencies, pinned skills, formatting, strict
          linting, TypeScript 7, tests, and local hooks are wired up so live
          implementations can start immediately.
        </p>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {DEMO_SITE.commands.map(({ label, command }) => (
            <div
              key={command}
              className="rounded-xl border border-line bg-card/70 p-4"
            >
              <dt className="font-mono text-xs tracking-wider text-mute uppercase">
                {label}
              </dt>
              <dd className="mt-2 font-mono text-sm font-medium text-ink">
                {command}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-mute">
        <span>Bun · TanStack Start · React 19 · Tailwind v4 · Vite 8</span>
        <span>Read AGENTS.md and BRIEF.md before building</span>
      </footer>
    </main>
  )
}
