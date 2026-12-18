import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router"
import type { ReactNode } from "react"

import { TooltipProvider } from "@/components/ui/tooltip"
import { DEMO_SITE } from "#/lib/demo-meta"
import appCss from "#/styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: DEMO_SITE.title },
      { name: "description", content: DEMO_SITE.tagline },
      { name: "theme-color", content: "#efefef" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootDocument,
  notFoundComponent: RootNotFound,
})

function RootNotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-site flex-col justify-center px-6 py-16">
      <p className="font-mono text-xs tracking-widest text-mute uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 text-3xl font-medium tracking-tight text-ink">
        That route does not exist yet.
      </h1>
      <p className="mt-3 max-w-prose text-base text-mute">
        Return to the workspace home route or add a new TanStack Start route
        under <code className="font-mono text-sm text-ink">src/routes/</code>.
      </p>
      <div className="mt-6">
        <a
          href="/"
          className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
        >
          Back to workspace
        </a>
      </div>
    </main>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <TooltipProvider>{children}</TooltipProvider>
        <Scripts />
      </body>
    </html>
  )
}
