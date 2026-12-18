import { describe, expect, test } from "bun:test"

import { DEMO_SITE, formatPageTitle } from "#/lib/demo-meta"

describe("demo workspace metadata", () => {
  test("exposes expected title and starter commands", () => {
    expect(DEMO_SITE.title).toBe("Konabos AI Workflow Demo")
    expect(DEMO_SITE.commands.map((item) => item.command)).toEqual([
      "bun run dev",
      "bun run check",
      "bun run test",
    ])
  })

  test("formats default and nested page titles consistently", () => {
    expect(formatPageTitle()).toBe("Konabos AI Workflow Demo")
    expect(formatPageTitle("Variation A")).toBe(
      "Variation A | Konabos AI Workflow Demo"
    )
  })
})
