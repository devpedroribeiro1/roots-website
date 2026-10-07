import type { Metadata } from 'next'
import { BlogList } from '@/components/blog/BlogList'
import { getBlogTextos } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const t = getBlogTextos()
  return buildMetadata({ title: t.titulo, description: t.descricao, path: '/blog' })
}

export default function BlogPage() {
  return <BlogList page={1} />
}
