import { describe, expect, it } from "vitest"
import {
  careItems,
  cbdCards,
  longform,
  questions,
  reviews,
} from "../src/content/home"

describe("home content", () => {
  it("has five care items and eight reviews in the approved order", () => {
    expect(careItems.map((item) => item.title)).toEqual([
      "Exames de Rotina",
      "Prescrição de Cannabis",
      "Todas as idades e famílias",
      "Clínica Geral",
      "Tratamento Participativo",
    ])
    expect(reviews).toHaveLength(8)
    expect(reviews[0]?.name).toBe("Iarandu Mesquita")
    expect(reviews[7]?.name).toBe("DVS")
  })

  it("keeps the supplied long texts and the included return visit", () => {
    expect(longform.clinica.paragraphs.join(" ")).toContain("clínico geral")
    expect(longform.sobre.paragraphs.join(" ")).toContain("Programa de Saúde da Família")
    expect(longform.cannabis.paragraphs.join(" ")).toContain("USP")
    expect(longform.telemedicina.paragraphs.join(" ")).toContain("Conselho Federal de Medicina")
    expect(longform.sobre.paragraphs.join(" ")).toContain("Universidade de Lisboa")
    expect(questions).toHaveLength(6)
    expect(questions.find((item) => item.question.includes("retorno"))?.answer).toContain(
      "incluso nos R$ 200",
    )
  })

  it("explains CBD in her voice without naming an association", () => {
    expect(cbdCards).toHaveLength(5)
    const joined = cbdCards.map((card) => card.body).join(" ")
    expect(joined).toContain("sistema endocanabinoide")
    expect(joined).not.toContain("APEPI")
    expect(joined).not.toContain("ABRACE")
    expect(joined).not.toMatch(/\d+\s*mg/)
  })
})
