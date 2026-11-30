import { associations, callout, pageIntro } from "../content/associations"
import { escapeHtml } from "../html"

export function renderAssociationsAnswer(): string {
  const blocks = associations
    .map((association) => {
      const steps = association.steps
        .map((step) => {
          const body = step.href
            ? `<a href="${escapeHtml(step.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(step.body)}</a>`
            : escapeHtml(step.body)
          return `<li>${body}</li>`
        })
        .join("")
      return `<h3><a href="${escapeHtml(association.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(association.name)}</a></h3>
        <p>${escapeHtml(association.intro)}</p>
        <ol>${steps}</ol>`
    })
    .join("")

  return `<p>${escapeHtml(pageIntro)}</p>${blocks}<p>${escapeHtml(callout)}</p>`
}
