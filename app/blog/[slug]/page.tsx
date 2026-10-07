import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PostBody } from '@/components/blog/PostBody'
import { JsonLd } from '@/components/seo/JsonLd'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { getBlogTextos, getPost, getPosts } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return buildMetadata({
    title: post.titulo,
    description: post.resumo,
    path: `/blog/${post.slug}`,
    image: post.capa,
    type: 'article',
    publishedTime: post.data,
  })
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const convite = getBlogTextos()

  return (
    <>
      <article className="bg-surface-page py-section">
        <div className="mx-auto w-full max-w-narrow px-gutter">
          <nav aria-label="Você está em" className="mb-6 text-sm">
            <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-muted">
              <li>
                <Link href="/">Início</Link>
              </li>
              <li aria-hidden="true">·</li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl">{post.titulo}</h1>
          <p className="mt-4 text-sm text-muted">
            <time dateTime={post.data}>{formatDate(post.data)}</time> · {post.autor}
          </p>
          <Image
            src={post.capa}
            alt=""
            width={760}
            height={428}
            priority
            className="my-8 h-auto w-full rounded-media"
          />
          <div className="text-lg">
            <PostBody source={post.conteudo} />
          </div>
        </div>
      </article>
      <ClosingCta
        origem={`artigo:${post.slug}`}
        titulo={convite.conviteTitulo}
        texto={convite.conviteTexto}
        cta={convite.conviteCta}
      />
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { nome: 'Início', path: '/' },
          { nome: 'Blog', path: '/blog' },
          { nome: post.titulo, path: `/blog/${post.slug}` },
        ])}
      />
    </>
  )
}
