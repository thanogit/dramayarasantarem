import { describe, expect, it } from "vitest"
import { renderHomePage } from "../src/render/home"

describe("associations in the FAQ", () => {
  it("explains APEPI and ABRACE inside one question", () => {
    document.body.innerHTML = renderHomePage()
    const item = document.getElementById("associacoes")
    const text = item?.textContent ?? ""
    expect(item?.querySelector("summary")?.textContent).toBe("Com quais associações eu trabalho")
    expect(text).toContain("A associação não substitui a consulta.")
    expect(text).toContain("Associar-se")
    expect(text).toContain("5 dias úteis")
    expect(item?.querySelector('a[href="https://associado.apepi.org/planos"]')).not.toBeNull()
    expect(item?.querySelector('a[href="https://apepi.org"]')).not.toBeNull()
    expect(
      item?.querySelector('a[href="https://abraceesperanca.org.br/cadastro-de-pacientes/"]'),
    ).not.toBeNull()
    expect(item?.querySelector('a[href="https://abraceesperanca.org.br/"]')).not.toBeNull()
    expect(text).not.toMatch(/\d+\s*mg/)
    expect(text).not.toContain("modo de usar")
    expect(document.querySelector('a[href="/associacoes"]')).toBeNull()
  })
})
