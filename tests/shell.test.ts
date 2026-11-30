import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { generalWhatsappHref } from "../src/links"
import { renderShell } from "../src/render/shell"

describe("shell", () => {
  it("renders identity, one agenda link, and the general WhatsApp", () => {
    document.body.innerHTML = renderShell("<main>conteudo</main>")
    expect(document.body.textContent).toContain(site.name)
    expect(document.body.textContent).toContain(site.crm)
    expect(document.body.textContent).toContain("conteudo")

    const dialog = document.querySelector("#booking-dialog")
    expect(dialog?.textContent).toContain(site.prebookingNotice)
    expect(dialog?.textContent).toContain(site.pixKey)
    expect(dialog?.querySelector(`a[href="${site.calendlyUrl}"]`)?.textContent).toContain(
      "Continuar para a agenda",
    )
    expect(document.querySelectorAll("[data-open-booking]").length).toBeGreaterThan(0)
    const directAgenda = [...document.querySelectorAll("a")].filter(
      (anchor) =>
        anchor.getAttribute("href") === site.calendlyUrl &&
        !anchor.closest("#booking-dialog"),
    )
    expect(directAgenda).toHaveLength(0)
    expect(
      [...document.querySelectorAll("a")].some(
        (anchor) => anchor.getAttribute("href") === generalWhatsappHref(),
      ),
    ).toBe(true)
    expect(document.body.textContent).not.toContain("Retorno — consulta online")
    expect(document.querySelector(".sticky-bar")).not.toBeNull()
    expect(document.querySelector('a[href="/associacoes"]')).toBeNull()
    expect(document.querySelector('a[href="/#cannabis"]')).toBeNull()
    expect(document.body.innerHTML).toContain("Se não abrir, copie este endereço")
  })
})
