import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { IndiceLateral, IndiceRecolhido } from '@/components/blog/IndiceArtigo'
import { LeiaTambem } from '@/components/blog/LeiaTambem'
import { PostBody } from '@/components/blog/PostBody'
import { PostMeta } from '@/components/blog/PostMeta'
import { titulosDoArtigo } from '@/components/blog/texto'
import { JsonLd } from '@/components/seo/JsonLd'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { getBlogTextos, getPost, getPosts } from '@/lib/content'
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

/** O índice só ajuda em artigos com várias seções. */
const MINIMO_PARA_INDICE = 3

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return buildMetadata({
    title: post.titulo,
    description: post.resumo,
    path: `/blog/${post.slug}`,
    image: post.capa || undefined,
    type: 'article',
    publishedTime: post.data,
  })
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const textos = getBlogTextos()
  const titulos = titulosDoArtigo(post.conteudo)
  const comIndice = titulos.length >= MINIMO_PARA_INDICE
  const artigoLd = articleJsonLd(post)
  if (!post.capa) delete artigoLd.image

  return (
    <>
      <article className="bg-surface-page py-section-tight md:py-section">
        <div className="mx-auto w-full max-w-container px-gutter">
          <header className="max-w-[52rem]">
            <nav aria-label="Você está em" className="mb-6 text-sm">
              <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
                <li>
                  <Link href="/">Início</Link>
                </li>
                <li aria-hidden="true">·</li>
                <li>
                  <Link href="/blog">{textos.titulo}</Link>
                </li>
              </ol>
            </nav>
            <h1 className="blog-artigo-h1 blog-quebra text-balance">{post.titulo}</h1>
            {post.resumo && <p className="mt-5 max-w-[42rem] text-lg md:text-xl">{post.resumo}</p>}
            <PostMeta post={post} comAutor className="mt-5" />
          </header>

          {post.capa && (
            <div className="relative mt-8 aspect-[16/9] max-w-[64rem] overflow-hidden rounded-media bg-surface-sunken">
              <Image src={post.capa} alt="" fill priority sizes="(min-width: 1072px) 1024px, 100vw" className="object-cover" />
            </div>
          )}

          <div className={`mt-8 md:mt-9 ${comIndice ? 'blog-colunas' : ''}`}>
            <div className="min-w-0 max-w-[42rem]">
              {comIndice && <IndiceRecolhido titulo={textos.indiceTitulo} titulos={titulos} />}
              <PostBody value={post.conteudo ?? []} titulos={titulos} />
            </div>
            {comIndice && <IndiceLateral titulo={textos.indiceTitulo} titulos={titulos} />}
          </div>
        </div>
      </article>
      <LeiaTambem slugAtual={post.slug} />
      <ClosingCta
        origem={`artigo:${post.slug}`}
        titulo={textos.conviteTitulo}
        texto={textos.conviteTexto}
        cta={textos.conviteCta}
      />
      <JsonLd data={artigoLd} />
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
