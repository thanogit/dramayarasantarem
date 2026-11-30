import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import {
  generalWhatsappHref,
  receiptWhatsappHref,
  showReturnBooking,
  whatsappHref,
} from "../src/links"

describe("links", () => {
  it("keeps contact values from the spec", () => {
    expect(site.whatsappDisplay).toBe("+55 41 9711-1138")
    expect(site.whatsappE164).toBe("554197111138")
    expect(site.pixKey).toBe("mayara.santarem@gmail.com")
    expect(site.calendlyUrl).toBe("https://calendly.com/dramayarasantarem")
    expect(site.returnCalendlyUrl).toBe("")
    expect(site.name).toBe("Dra. Mayara Santarém")
    expect(site.crm).toBe("CRM-PR 32431")
  })

  it("builds a wa.me link with the encoded message", () => {
    expect(whatsappHref("Olá, teste")).toBe(
      "https://wa.me/554197111138?text=Ol%C3%A1%2C%20teste",
    )
  })

  it("uses two different prepared messages", () => {
    expect(generalWhatsappHref()).toContain(
      encodeURIComponent("Olá, Dra. Mayara, vim pelo site."),
    )
    expect(receiptWhatsappHref()).toContain(
      encodeURIComponent(
        "Olá, Dra. Mayara, segue o comprovante do PIX da minha consulta.",
      ),
    )
    expect(generalWhatsappHref()).not.toBe(receiptWhatsappHref())
  })

  it("hides the return booking until a url exists", () => {
    expect(showReturnBooking()).toBe(false)
  })
})
