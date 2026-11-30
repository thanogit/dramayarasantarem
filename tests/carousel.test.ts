import { afterEach, describe, expect, it, vi } from "vitest"
import { bindCarousel } from "../src/carousel"

function mount() {
  document.body.innerHTML = `<div data-carousel>
    <div data-carousel-viewport>
      <div data-carousel-track>
        <article class="carousel-card"></article>
        <article class="carousel-card"></article>
        <article class="carousel-card"></article>
        <article class="carousel-card"></article>
      </div>
    </div>
    <button data-carousel-prev></button>
    <button data-carousel-next></button>
    <div data-carousel-dots></div>
  </div>`
  const root = document.querySelector("[data-carousel]") as HTMLElement
  const viewport = root.querySelector("[data-carousel-viewport]") as HTMLElement
  Object.defineProperty(viewport, "clientWidth", { value: 600, configurable: true })
  return root
}

describe("carousel", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it("advances on its own and also on the next button", () => {
    vi.useFakeTimers()
    const root = mount()
    const track = root.querySelector("[data-carousel-track]") as HTMLElement
    bindCarousel(root)
    expect(track.style.transform).toBe("translateX(-0px)")
    vi.advanceTimersByTime(4500)
    expect(track.style.transform).not.toBe("translateX(-0px)")
    const afterTimer = track.style.transform
    root.querySelector<HTMLButtonElement>("[data-carousel-next]")?.click()
    expect(track.style.transform).not.toBe(afterTimer)
    expect(root.querySelectorAll(".carousel-dot").length).toBeGreaterThan(1)
  })

  it("stays still when the person prefers reduced motion", () => {
    vi.useFakeTimers()
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent() {
        return false
      },
      onchange: null,
    }))
    const root = mount()
    const track = root.querySelector("[data-carousel-track]") as HTMLElement
    bindCarousel(root)
    vi.advanceTimersByTime(9000)
    expect(track.style.transform).toBe("translateX(-0px)")
  })
})
