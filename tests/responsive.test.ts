import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const css = readFileSync("src/styles/global.css", "utf8")

describe("responsive css", () => {
  it("locks the palette and type", () => {
    expect(css).toContain("#F4F7FB")
    expect(css).toContain("#16324F")
    expect(css).toContain("#5C6E82")
    expect(css).toContain("#FFFFFF")
    expect(css).toContain("#1E4E8C")
    expect(css).toContain("#163E6F")
    expect(css).toContain("#2F6FAD")
    expect(css).toContain("Newsreader")
    expect(css).toContain("Source Sans 3")
  })

  it("keeps a centered column on large monitors", () => {
    expect(css).toContain("max-width: 1120px")
    expect(css).toContain("65ch")
    expect(css).toContain("overflow-x: hidden")
  })

  it("switches layout at 1024px and stacks cards on phones", () => {
    expect(css).toContain("@media (max-width: 1023px)")
    expect(css).toContain("@media (min-width: 1024px)")
    expect(css).toContain("@media (max-width: 719px)")
    expect(css).toContain("@media (min-width: 720px)")
    expect(css).toContain("min-height: 44px")
    expect(css).toContain("env(safe-area-inset-bottom)")
    expect(css).toContain("orientation: landscape")
  })

  it("animates the review carousel", () => {
    expect(css).toContain("transition: transform 0.6s ease")
    expect(css).toContain("@keyframes carousel-progress")
    expect(css).toContain("prefers-reduced-motion: reduce")
  })
})
