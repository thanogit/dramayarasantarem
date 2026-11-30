import { describe, expect, it } from "vitest"
import { bindBooking } from "../src/booking"

describe("booking dialog", () => {
  it("opens the PIX notice before the calendar", () => {
    document.body.innerHTML = `<button type="button" data-open-booking>Agendar consulta</button>
      <dialog id="booking-dialog"><button type="button" data-close-booking>Fechar</button></dialog>`
    const dialog = document.querySelector("dialog") as HTMLDialogElement
    dialog.showModal = () => dialog.setAttribute("open", "")
    dialog.close = () => dialog.removeAttribute("open")
    bindBooking()
    document.querySelector<HTMLButtonElement>("[data-open-booking]")?.click()
    expect(dialog.hasAttribute("open")).toBe(true)
    document.querySelector<HTMLButtonElement>("[data-close-booking]")?.click()
    expect(dialog.hasAttribute("open")).toBe(false)
  })
})
