import type { PortableTextBlock } from 'next-sanity'

export type Cliente = {
  slug: string
  nome: string
  logo: string // caminho para SVG
  segmento?: string
  cidade?: string
  execucao?: string // o que a Roots faz para ele
  resultado?: string
  periodo?: string
  depoimento?: { texto: string; autor: string; cargo: string }
  destaque: boolean // define o primeiro card do carrossel
  ordem: number
}

export type Site = {
  nome: string
  url: string
  imagem: string // URL da imagem
  imagemAlt?: string
  tipo: string
  descricao?: string
  cliente?: { nome: string; segmento?: string }
}

export type Post = {
  slug: string
  titulo: string
  resumo: string
  capa: string // URL da imagem
  data: string // ISO
  autor: string
  conteudo: PortableTextBlock[]
}

export type Servico = { nome: string; resumo: string; inclui: string[] }
export type FAQ = { pergunta: string; resposta: string }

export type Pilares = { essenciais: string[]; tecnicos: string[] }

export type EtapaRoots = { letra: string; palavra: string; explicacao: string }

export type SecaoLegal = { titulo: string; paragrafos: string[] }
export type PaginaLegal = { titulo: string; atualizadoEm: string; secoes: SecaoLegal[] }
