import { config } from './config'

/** Único ponto de montagem de links wa.me. */
export function buildWhatsAppUrl(): string {
  const { numero, mensagemPadrao } = config.whatsapp
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagemPadrao)}`
}
