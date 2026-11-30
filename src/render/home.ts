import {
  careItems,
  cbdCards,
  longform,
  questions,
  reviews,
} from "../content/home"
import { renderAssociationsAnswer } from "./associations"
import { site } from "../config"
import { escapeHtml } from "../html"
import { generalWhatsappHref } from "../links"
import { renderShell } from "./shell"

function externalAnchor(
  label: string,
  href: string,
  kind: "primary" | "secondary",
  visible: string,
): string {
  return `<a class="button button-${kind}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(visible)}</p>`
}

function agendaButtons(): string {
  return `<div class="actions">${externalAnchor("WhatsApp", generalWhatsappHref(), "secondary", site.whatsappDisplay)}
    <button type="button" class="button button-primary" data-open-booking>Agendar consulta</button></div>`
}

function paragraphs(items: readonly string[]): string {
  return items.map((item) => `<p>${escapeHtml(item)}</p>`).join("")
}

export function renderHomePage(): string {
  const care = careItems
    .map(
      (item) =>
        `<article><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join("")
  const quotes = reviews
    .map(
      (review) =>
        `<article class="carousel-card"><p>${escapeHtml(review.quote)}</p><p class="review-by">${escapeHtml(review.name)} · ${escapeHtml(review.when)}</p></article>`,
    )
    .join("")
  const faqs = [
    ...questions.map((item) => ({
      question: item.question,
      body: paragraphs([item.answer]),
      id: "",
    })),
    {
      question: "Por que ter um clínico geral?",
      body: paragraphs(longform.clinica.paragraphs),
      id: "clinica-geral",
    },
    {
      question: "Quais os benefícios do Tratamento com Cannabis",
      body: paragraphs(longform.cannabis.paragraphs),
      id: "cannabis",
    },
    {
      question: "Com quais associações eu trabalho",
      body: renderAssociationsAnswer(),
      id: "associacoes",
    },
    ...cbdCards.map((card) => ({
      question: card.title,
      body: paragraphs([card.body]),
      id: "",
    })),
  ]
    .map(
      (item, index) =>
        `<details class="faq-item"${item.id ? ` id="${item.id}"` : ""}${index === 0 ? " open" : ""}><summary>${escapeHtml(item.question)}</summary>${item.body}</details>`,
    )
    .join("")

  const main = `<section id="abertura" class="hero"><div class="wrap hero-grid">
      <img class="hero-photo" src="${escapeHtml(site.portraitSrc)}" alt="${escapeHtml(site.portraitAlt)}" />
      <div class="hero-copy">
        <hr class="accent" />
        <p class="kicker">Clínica geral · consulta online</p>
        <h1>Sua médica, de onde você estiver.</h1>
        <p>Mais de 10 anos de clínica geral, no público e no particular. Cuidado integrado, prevenção e um vínculo de verdade para entender o que só você vive.</p>
        <p>A consulta é online: escuta ativa, contato constante e o mesmo acolhimento, esteja você onde estiver.</p>
        <p class="serif">${escapeHtml(site.name)}</p>
        <p>${escapeHtml(site.priceLine)}</p>
        ${agendaButtons()}
      </div>
    </div></section>
    <section id="especialidades" class="section"><div class="wrap">
      <h2>Especialidades</h2>
      <div class="care-grid">${care}</div>
    </div></section>
    <section id="opinioes" class="section" data-carousel><div class="wrap">
      <h2>O que os pacientes contam</h2>
      <div class="carousel-viewport" data-carousel-viewport>
        <div class="carousel-track" data-carousel-track>${quotes}</div>
      </div>
      <div class="carousel-controls">
        <button type="button" data-carousel-prev aria-label="Anterior">Anterior</button>
        <div class="carousel-dots" data-carousel-dots></div>
        <button type="button" data-carousel-next aria-label="Próxima">Próxima</button>
      </div>
      <p><a href="${escapeHtml(site.doctoraliaReviewsUrl)}" target="_blank" rel="noopener noreferrer">Ver as 37 opiniões no Doctoralia</a></p>
    </div></section>
    <section id="perguntas" class="section"><div class="wrap">
      <h2>Perguntas frequentes</h2>
      ${faqs}
    </div></section>
    <section id="fecho" class="section fecho"><div class="wrap fecho-panel">
      <h2>Vamos cuidar de você?</h2>
      <p>Escolha um horário para a consulta online.</p>
      ${agendaButtons()}
    </div></section>`

  return renderShell(main)
}
