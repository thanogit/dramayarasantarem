import { site } from "../config"
import { escapeHtml } from "../html"
import { generalWhatsappHref, showReturnBooking } from "../links"

const nav = [
  ["/#especialidades", "Especialidades"],
  ["/#perguntas", "Perguntas"],
  ["/sobre", "Sobre"],
] as const

function actionLinks(): string {
  const whatsapp = generalWhatsappHref()
  const returnLink = showReturnBooking()
    ? `<a class="button button-secondary" href="${escapeHtml(site.returnCalendlyUrl)}" target="_blank" rel="noopener noreferrer">Agendar retorno</a>`
    : ""
  return `${returnLink}
    <a class="button button-secondary" href="${escapeHtml(whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(site.whatsappDisplay)}</p>
    <button type="button" class="button button-primary" data-open-booking>Agendar consulta</button>`
}

export function renderHeader(): string {
  const links = nav
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join("")
  return `<header class="header"><div class="wrap header-inner">
    <a class="brand" href="/">${escapeHtml(site.name)}</a>
    <nav class="header-nav">${links}</nav>
    <div class="header-actions">${actionLinks()}</div>
  </div></header>`
}

export function renderStickyBar(): string {
  return `<div class="sticky-bar"><div class="wrap">
    <p class="sticky-note">Pré-agendamento. A confirmação é depois do PIX.</p>
    <div class="sticky-actions">${actionLinks()}</div>
  </div></div>`
}

export function renderFooter(): string {
  return `<footer class="footer"><div class="wrap">
    <p>${escapeHtml(site.name)} · ${escapeHtml(site.crm)} · consulta online</p>
    <p><a href="/#especialidades">Especialidades</a> · <a href="/sobre">Sobre</a> · <a href="/#perguntas">Perguntas</a></p>
  </div></footer>`
}

export function renderShell(main: string): string {
  return `${renderHeader()}<main>${main}</main>${renderFooter()}${renderStickyBar()}${renderBookingDialog()}`
}

function renderBookingDialog(): string {
  return `<dialog id="booking-dialog" class="booking-dialog">
    <h2>Antes de agendar</h2>
    <p>${escapeHtml(site.prebookingNotice)}</p>
    <p>Chave PIX: <strong>${escapeHtml(site.pixKey)}</strong></p>
    <div class="actions">
      <a class="button button-primary" href="${escapeHtml(site.calendlyUrl)}" target="_blank" rel="noopener noreferrer">Continuar para a agenda</a>
      <button type="button" class="button button-secondary" data-close-booking>Fechar</button>
    </div>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(site.calendlyUrl)}</p>
  </dialog>`
}
