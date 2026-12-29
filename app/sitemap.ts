import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/config'
import { getPosts, getPostsPage } from '@/lib/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  // sem artigos, /blog leva noindex e fica fora do sitemap
  const blog = posts.length > 0 ? ['/blog'] : []
  const estaticas = ['/', '/solucoes', '/o-metodo', '/resultados', ...blog, '/politica-de-privacidade', '/termos-de-uso']
  const { totalPages } = await getPostsPage(1)
  const paginacao = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => `/blog/pagina/${i + 2}`)

  return [
    ...[...estaticas, ...paginacao].map((path) => ({ url: `${siteUrl}${path}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.data) })),
  ]
}
