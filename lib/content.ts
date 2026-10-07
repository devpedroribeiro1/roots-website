/**
 * ÚNICO ponto de acesso ao conteúdo. Componentes e páginas nunca importam de
 * /content diretamente. Para migrar para um CMS headless, troque apenas a
 * implementação deste arquivo, mantendo as assinaturas.
 */
import { clientes } from '@/content/clientes'
import { faq } from '@/content/faq'
import { politicaPrivacidade, termosUso } from '@/content/legal'
import { blogPagina, home, metodo, metodoRoots, paginasMeta, sobre } from '@/content/paginas'
import { posts } from '@/content/posts'
import { servicos, servicosIcones, servicosTitulo } from '@/content/servicos'
import type { Cliente, EtapaMetodo, FAQ, PaginaLegal, Post, Servico } from './types'

export const POSTS_PER_PAGE = 9

/** Clientes ordenados: `destaque` primeiro, depois por `ordem`. */
export function getClientes(): Cliente[] {
  return [...clientes].sort((a, b) => {
    if (a.destaque !== b.destaque) return a.destaque ? -1 : 1
    return a.ordem - b.ordem
  })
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
export function getFaq(): FAQ[] {
  return faq
}
export function getMetodo(): EtapaMetodo[] {
  return metodo
}
export function getMetodoRoots() {
  return metodoRoots
}
export function getHome() {
  return home
}
export function getSobre() {
  return sobre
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

/** Posts do mais recente para o mais antigo. */
export function getPosts(): Post[] {
  return [...posts].sort((a, b) => b.data.localeCompare(a.data))
}
export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}
export function getPostsPage(page: number): { items: Post[]; totalPages: number } {
  const all = getPosts()
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE))
  const start = (page - 1) * POSTS_PER_PAGE
  return { items: all.slice(start, start + POSTS_PER_PAGE), totalPages }
}
