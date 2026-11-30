import { site } from "./config"

export function whatsappHref(message: string): string {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`
}

export function generalWhatsappHref(): string {
  return whatsappHref(site.generalWhatsappMessage)
}

export function receiptWhatsappHref(): string {
  return whatsappHref(site.receiptWhatsappMessage)
}

export function showReturnBooking(): boolean {
  return site.returnCalendlyUrl.trim().length > 0
}
