import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogList } from '@/components/blog/BlogList'
import { getBlogTextos, getPostsPage } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ n: string }> }

export async function generateStaticParams() {
  const { totalPages } = await getPostsPage(1)
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({ n: String(i + 2) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params
  const t = getBlogTextos()
  return buildMetadata({
    title: `${t.titulo}, página ${n}`,
    description: t.descricao,
    path: `/blog/pagina/${n}`,
  })
}

export default async function BlogPaginaPage({ params }: Props) {
  const { n } = await params
  const page = Number(n)
  const { totalPages } = await getPostsPage(1)
  if (!Number.isInteger(page) || page < 2 || page > totalPages) notFound()
  return <BlogList page={page} />
}
