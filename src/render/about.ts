import { careItems, longform } from "../content/home"
import { site } from "../config"
import { escapeHtml } from "../html"
import { renderShell } from "./shell"

export function renderAboutPage(): string {
  const services = careItems
    .map((item) => `<p>${escapeHtml(item.title)}. ${escapeHtml(item.body)}</p>`)
    .join("")
  const formation = longform.sobre.paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("")

  return renderShell(`<section class="section about"><div class="wrap about-copy">
    <img class="about-photo" src="${escapeHtml(site.portraitSrc)}" alt="${escapeHtml(site.portraitAlt)}" />
    <h1>${escapeHtml(site.name)}</h1>
      <hr class="accent" />
      <p class="about-line">Médica clínica geral</p>
      <p class="about-line">${escapeHtml(site.crm)}</p>
      <p class="about-line">Consulta online</p>
      <h2>Formação profissional</h2>
      ${formation}
      <h2>Serviços ofertados</h2>
      ${services}
  </div></section>`)
}
