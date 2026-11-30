import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { renderHomePage } from "../src/render/home"

describe("home page", () => {
  it("shows the hero, the booking rule, and the PIX key", () => {
    document.body.innerHTML = renderHomePage()
    const text = document.body.textContent ?? ""
    expect(text).toContain("Sua médica, de onde você estiver.")
    expect(text).toContain(site.priceLine)
    expect(text).not.toContain("Retorno incluso, em até 30 dias.")
    expect(document.querySelector("#abertura")?.textContent).not.toContain(site.prebookingNotice)
    expect(text).toContain(site.prebookingNotice)
    expect(text).toContain(site.pixKey)
    expect(document.querySelector(`img[src="${site.portraitSrc}"]`)).not.toBeNull()
    expect(document.querySelector("#fecho")?.textContent).not.toContain(site.prebookingNotice)
    expect(document.querySelector("#fecho")?.textContent).not.toContain(site.pixKey)
    expect(document.querySelector("#fecho")?.textContent).toContain("Escolha um horário")
  })

  it("renders every section without association names or a street address", () => {
    document.body.innerHTML = renderHomePage()
    for (const id of ["abertura", "especialidades", "opinioes", "perguntas", "fecho"]) {
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(document.getElementById("telemedicina")).toBeNull()
    expect(document.body.textContent).not.toContain("Atendimento sem fronteiras")
    expect(document.querySelector("#cannabis")?.textContent).toContain(
      "Quais os benefícios do Tratamento com Cannabis",
    )
    expect(document.querySelector("#clinica-geral")?.textContent).toContain(
      "Por que ter um clínico geral?",
    )
    expect(document.body.textContent).toContain("O atendimento é online?")
    expect(document.querySelectorAll("#especialidades article")).toHaveLength(5)
    expect(document.body.textContent).toContain("Especialidades")
    expect(document.getElementById("cuidado")).toBeNull()
    expect(document.querySelectorAll("#opinioes article")).toHaveLength(8)
    expect(document.querySelector("#cannabis .cbd-card")).toBeNull()
    expect(document.getElementById("prova")).toBeNull()
    expect(document.body.textContent).not.toContain("5 de 5 em 37 opiniões")
    const details = document.querySelectorAll("#perguntas details")
    expect(details).toHaveLength(14)
    expect(details[0]?.hasAttribute("open")).toBe(true)
    expect(details[1]?.hasAttribute("open")).toBe(false)
    expect(details[9]?.textContent).toContain("O que é o CBD")
    expect(document.querySelector("#associacoes summary")?.textContent).toBe(
      "Com quais associações eu trabalho",
    )
    expect(document.body.textContent).toContain("APEPI")
    expect(document.body.textContent).toContain("ABRACE")
    const card = document.querySelector("#opinioes .carousel-card")
    const quote = card?.querySelector("p:not(.review-by)")
    const byline = card?.querySelector(".review-by")
    expect(quote?.querySelector(".review-by")).toBeNull()
    expect(byline?.textContent).toContain("Iarandu Mesquita")
    expect(quote && byline && (quote.compareDocumentPosition(byline) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy()
    expect(document.getElementById("sobre")).toBeNull()
    expect(document.body.textContent).not.toContain("Universidade de Lisboa")
    expect(document.body.textContent).not.toContain("CAPS")
    expect(document.querySelector('a[href="/associacoes"]')).toBeNull()
    expect(document.body.textContent).not.toContain("Já tenho receita")
    const text = document.body.textContent ?? ""
    expect(text).not.toContain("Desembargador")
    expect(text).not.toContain("Araucárias")
  })
})
