/**
 * ÚNICO ponto de acesso ao conteúdo. Componentes e páginas nunca importam de
 * /content diretamente. Clientes, FAQ e posts vêm do Sanity; o restante, de /content.
 */
import { politicaPrivacidade, termosUso } from '@/content/legal'
import { blogPagina, home, metodoRoots, oMetodo, paginasMeta, resultados } from '@/content/paginas'
import { servicos, servicosIcones, servicosTitulo } from '@/content/servicos'
import { solucoesPagina, solucoesTextos } from '@/content/solucoes'
import type { SanityImageSource } from '@sanity/image-url'
import { urlFor } from './sanity/image'
import { sanityFetch } from './sanity/client'
import { CLIENTES_QUERY, DEPOIMENTOS_QUERY, FAQ_QUERY, POST_QUERY, POSTS_QUERY, SITES_QUERY } from './sanity/queries'
import type { Cliente, Depoimento, EtapaRoots, FAQ, PaginaLegal, Post, Servico, Site } from './types'

export const POSTS_PER_PAGE = 9

/** Clientes do Sanity: `destaque` primeiro, depois por `ordem`. */
export async function getClientes(): Promise<Cliente[]> {
  const items = await sanityFetch<Array<Omit<Cliente, 'logo'> & { logo: SanityImageSource }>>(CLIENTES_QUERY)
  return items.map((c) => ({ ...c, logo: urlFor(c.logo).url() }))
}

/** Depoimentos do Sanity: `destaque` primeiro, depois por `ordem`. */
export async function getDepoimentos(): Promise<Depoimento[]> {
  type Raw = Omit<Depoimento, 'cliente'> & { cliente: (Omit<NonNullable<Depoimento['cliente']>, 'logo'> & { logo?: SanityImageSource }) | null }
  const items = await sanityFetch<Raw[]>(DEPOIMENTOS_QUERY)
  return items.map(({ cliente, ...d }) => ({
    ...d,
    origem: d.origem ?? 'google',
    ...(cliente?.logo ? { cliente: { ...cliente, logo: urlFor(cliente.logo).url() } } : {}),
  }))
}

/** Sites entregues pela Roots, por `ordem`. */
export async function getSites(): Promise<Site[]> {
  const items = await sanityFetch<Array<Omit<Site, 'imagem'> & { imagem: SanityImageSource }>>(SITES_QUERY)
  return items.map((s) => ({ ...s, imagem: urlFor(s.imagem).width(1200).height(750).fit('crop').url() }))
}

export function getServicos(): Servico[] {
  return servicos
}
export function getServicosIcones() {
  return servicosIcones
}
export function getServicosTitulo() {
  return servicosTitulo
}
export function getSolucoesPagina() {
  return solucoesPagina
}
/** Serviços com os textos da página Soluções; falha no build se faltar o texto de algum. */
export function getSolucoes() {
  return servicos.map((s) => {
    const textos = solucoesTextos[s.nome]
    if (!textos) throw new Error(`content/solucoes.ts: falta o texto de "${s.nome}"`)
    return { ...s, ...textos }
  })
}
export async function getFaq(): Promise<FAQ[]> {
  return sanityFetch<FAQ[]>(FAQ_QUERY)
}
export function getMetodoRoots(): EtapaRoots[] {
  return metodoRoots
}
export function getHome() {
  return home
}
export function getOMetodo() {
  return oMetodo
}
export function getResultadosTextos() {
  return resultados
}
export function getBlogTextos() {
  return blogPagina
}
export function getPaginaMeta() {
  return paginasMeta
}
export function getPaginaLegal(tipo: 'privacidade' | 'termos'): PaginaLegal {
  return tipo === 'privacidade' ? politicaPrivacidade : termosUso
}

type PostRaw = Omit<Post, 'capa'> & { capa: (SanityImageSource & { asset?: unknown }) | null }

/** Post sem imagem (campo vazio ou sem arquivo) fica com `capa` vazia. */
function toPost(p: PostRaw): Post {
  return { ...p, capa: p.capa?.asset ? urlFor(p.capa).width(1520).url() : '' }
}

/** Posts do mais recente para o mais antigo. */
export async function getPosts(): Promise<Post[]> {
  return (await sanityFetch<PostRaw[]>(POSTS_QUERY)).map(toPost)
}
export async function getPost(slug: string): Promise<Post | undefined> {
  const post = await sanityFetch<PostRaw | null>(POST_QUERY, { slug })
  return post ? toPost(post) : undefined
}
export async function getPostsPage(page: number): Promise<{ items: Post[]; totalPages: number }> {
  const all = await getPosts()
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE))
  const start = (page - 1) * POSTS_PER_PAGE
  return { items: all.slice(start, start + POSTS_PER_PAGE), totalPages }
}
