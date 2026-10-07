import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/config'
import { getPosts, getPostsPage } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const estaticas = ['/', '/servicos', '/sobre', '/blog', '/politica-de-privacidade', '/termos-de-uso']
  const { totalPages } = getPostsPage(1)
  const paginacao = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => `/blog/pagina/${i + 2}`)

  return [
    ...[...estaticas, ...paginacao].map((path) => ({ url: `${siteUrl}${path}` })),
    ...getPosts().map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.data) })),
  ]
}
