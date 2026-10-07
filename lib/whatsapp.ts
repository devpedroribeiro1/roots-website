import { config } from './config'

/**
 * Único ponto de montagem de links wa.me.
 * `origem` identifica onde o lead clicou (ex.: "servicos", "artigo:titulo-do-post")
 * e é anexada à mensagem pré-preenchida.
 */
export function buildWhatsAppUrl(origem: string): string {
  const { numero, mensagemPadrao } = config.whatsapp
  const texto = `${mensagemPadrao}\n\n(origem: ${origem})`
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}
