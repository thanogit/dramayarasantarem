import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { renderAboutPage } from "../src/render/about"

describe("about page", () => {
  it("uses the portrait, the credentials, and the story that left the home page", () => {
    document.body.innerHTML = renderAboutPage()
    const text = document.body.textContent ?? ""
    expect(document.querySelector(`img[src="${site.portraitSrc}"]`)).not.toBeNull()
    expect(text).toContain(site.name)
    expect(text).toContain("Médica clínica geral")
    expect(text).toContain(site.crm)
    expect(text).toContain("Formação profissional")
    expect(text).toContain("Universidade de Lisboa")
    expect(text).toContain("CAPS")
    expect(text).toContain("Serviços ofertados")
    expect(text).toContain("Exames de Rotina")
  })
})
