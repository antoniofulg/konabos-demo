export const DEMO_SITE = {
  title: "Konabos AI Workflow Demo",
  tagline:
    "Pre-warmed TanStack Start workspace ready for live variations and verification.",
  status: "Pre-warmed · Ready for live variations",
  commands: [
    { label: "Dev server", command: "bun run dev" },
    { label: "Full gate", command: "bun run check" },
    { label: "Unit tests", command: "bun run test" },
  ],
} as const

export function formatPageTitle(pageTitle?: string): string {
  return pageTitle ? `${pageTitle} | ${DEMO_SITE.title}` : DEMO_SITE.title
}
