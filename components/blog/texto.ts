import { toPlainText, type PortableTextBlock } from 'next-sanity'

const partesDaData = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Data curta para as linhas da lista: "15 dez. 2026". */
export function dataCurta(iso: string): string {
  return partesDaData
    .formatToParts(new Date(iso))
    .filter((p) => p.type !== 'literal')
    .map((p) => p.value)
    .join(' ')
}

const PALAVRAS_POR_MINUTO = 200

const ehTexto = (b: PortableTextBlock) => b._type === 'block'

/** Tempo de leitura pelo número de palavras do artigo; no mínimo 1 minuto. */
export function minutosDeLeitura(conteudo: PortableTextBlock[] | null | undefined): number {
  const palavras = toPlainText((conteudo ?? []).filter(ehTexto)).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO))
}

export type TituloArtigo = { chave: string; id: string; texto: string }

function slug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Títulos principais do artigo, com um id único para o índice e as âncoras. */
export function titulosDoArtigo(conteudo: PortableTextBlock[] | null | undefined): TituloArtigo[] {
  const usados = new Map<string, number>()
  return (conteudo ?? [])
    .filter((b) => ehTexto(b) && (b.style === 'h2' || b.style === 'h1'))
    .flatMap((b) => {
      const texto = toPlainText(b).trim()
      if (!texto || !b._key) return []
      const base = `secao-${slug(texto) || 'titulo'}`
      const vezes = (usados.get(base) ?? 0) + 1
      usados.set(base, vezes)
      return [{ chave: b._key, id: vezes === 1 ? base : `${base}-${vezes}`, texto }]
    })
}

type ImagemSanity = {
  asset?: { _ref?: string }
  crop?: { top?: number; bottom?: number; left?: number; right?: number }
}

/** Largura e altura reais da imagem, lidas da referência do Sanity ("image-…-1520x1000-jpg"), já com o corte. */
export function dimensoesDaImagem(imagem: ImagemSanity): { largura: number; altura: number } {
  const [, l, a] = imagem.asset?._ref?.match(/-(\d+)x(\d+)-/) ?? []
  if (!l || !a) return { largura: 1520, altura: 856 }
  const { top = 0, bottom = 0, left = 0, right = 0 } = imagem.crop ?? {}
  return {
    largura: Math.max(1, Math.round(Number(l) * (1 - left - right))),
    altura: Math.max(1, Math.round(Number(a) * (1 - top - bottom))),
  }
}
