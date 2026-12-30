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
  destaque: boolean // aparece primeiro nas listas
  ordem: number
}

/** Depoimento do Sanity (hoje, avaliações do perfil da Roots no Google). */
export type Depoimento = {
  id: string
  autor: string
  texto: string
  nota: number // de 1 a 5, com uma casa decimal
  origem: 'google' | 'outra'
  destaque: boolean
  cliente?: Pick<Cliente, 'slug' | 'nome' | 'logo' | 'resultado' | 'periodo'>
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

export type EtapaRoots = { letra: string; palavra: string; explicacao: string }

export type SecaoLegal = { titulo: string; paragrafos: string[] }
export type PaginaLegal = { titulo: string; atualizadoEm: string; secoes: SecaoLegal[] }

/** Análise de uma letra do ROOTS na página O Método; letra e palavra vêm de `EtapaRoots`, na mesma ordem. */
export type AnaliseRoots = {
  id: string // âncora na página
  ferramenta: string // ferramenta clássica
  pergunta: string
  apoio: string[]
  resultado: string
}
/** Trecho da declaração de posicionamento, com a letra do ROOTS que preenche a lacuna. */
export type TrechoDeclaracao = { antes: string; lacuna: string; depois: string; letra: string }
