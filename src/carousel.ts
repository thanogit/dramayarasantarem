const INTERVAL_MS = 4500
const GAP = 16

export function bindCarousel(root: HTMLElement): void {
  const viewport = root.querySelector<HTMLElement>("[data-carousel-viewport]")
  const track = root.querySelector<HTMLElement>("[data-carousel-track]")
  const prev = root.querySelector<HTMLButtonElement>("[data-carousel-prev]")
  const next = root.querySelector<HTMLButtonElement>("[data-carousel-next]")
  const dots = root.querySelector<HTMLElement>("[data-carousel-dots]")
  if (!viewport || !track || !prev || !next) return

  const cards = [...track.querySelectorAll<HTMLElement>(".carousel-card")]
  if (cards.length === 0) return

  let index = 0
  let timer: number | undefined
  const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)")
  const reduced = motionQuery?.matches ?? false

  const perView = () =>
    window.matchMedia?.("(min-width: 720px)").matches ? 2 : 1

  const maxIndex = () => Math.max(0, cards.length - perView())

  const paintDots = () => {
    if (!dots) return
    const pages = maxIndex() + 1
    dots.innerHTML = Array.from({ length: pages }, (_, page) => {
      const active = page === index ? " is-active" : ""
      return `<button type="button" class="carousel-dot${active}" data-carousel-dot="${page}" aria-label="Opinião ${page + 1}"></button>`
    }).join("")
  }

  const render = () => {
    const view = perView()
    index = Math.min(index, maxIndex())
    const width = viewport.clientWidth
    const card = (width - GAP * (view - 1)) / view
    for (const cardEl of cards) cardEl.style.flexBasis = `${card}px`
    track.style.transform = `translateX(-${index * (card + GAP)}px)`
    paintDots()
  }

  const go = (delta: number) => {
    const max = maxIndex()
    index += delta
    if (index > max) index = 0
    if (index < 0) index = max
    render()
  }

  const stop = () => {
    if (timer === undefined) return
    window.clearInterval(timer)
    timer = undefined
  }

  const start = () => {
    if (reduced || timer !== undefined) return
    timer = window.setInterval(() => go(1), INTERVAL_MS)
  }

  next.addEventListener("click", () => {
    go(1)
    stop()
    start()
  })
  prev.addEventListener("click", () => {
    go(-1)
    stop()
    start()
  })
  dots?.addEventListener("click", (event) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    const page = target.closest<HTMLElement>("[data-carousel-dot]")?.dataset.carouselDot
    if (page === undefined) return
    index = Number(page)
    render()
    stop()
    start()
  })

  root.addEventListener("mouseenter", stop)
  root.addEventListener("mouseleave", start)
  root.addEventListener("focusin", stop)
  root.addEventListener("focusout", start)
  window.addEventListener("resize", render)

  render()
  start()
}
