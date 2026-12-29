import type { Metadata } from 'next'
import { BlogList } from '@/components/blog/BlogList'
import { getBlogTextos, getPostsPage } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const t = getBlogTextos()
  const { items } = await getPostsPage(1)
  return {
    ...buildMetadata({ title: t.titulo, description: t.descricao, path: '/blog' }),
    // sem artigos, a página fica fora dos buscadores; volta sozinha com o primeiro post
    ...(items.length === 0 ? { robots: { index: false, follow: true } } : {}),
  }
}

export default function BlogPage() {
  return <BlogList page={1} />
}
