import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/lib/types'
import { PostMeta } from './PostMeta'

/** Um artigo em linha: data, título e resumo, com miniatura quando há capa. */
export function PostLinha({ post, nivel: Titulo = 'h2' }: { post: Post; nivel?: 'h2' | 'h3' }) {
  const temCapa = Boolean(post.capa)
  return (
    <li className="border-t border-border-subtle">
      <article
        className={`blog-item relative grid gap-x-5 gap-y-3 py-6 md:grid-cols-12 md:gap-6 ${
          temCapa ? 'grid-cols-[minmax(0,1fr)_88px]' : ''
        }`}
      >
        <PostMeta post={post} emLinha className="col-span-full md:col-span-2 md:pt-1" />
        <div className="min-w-0 md:col-span-7">
          <Titulo className="blog-quebra text-xl leading-snug md:text-2xl">
            <Link href={`/blog/${post.slug}`} className="text-heading no-underline after:absolute after:inset-0">
              <span className="blog-titulo">{post.titulo}</span>
            </Link>
          </Titulo>
          {post.resumo && <p className="mt-2 line-clamp-2">{post.resumo}</p>}
        </div>
        {temCapa && (
          <div className="relative aspect-square self-start overflow-hidden rounded-media bg-surface-sunken md:col-span-3 md:aspect-[3/2]">
            <Image src={post.capa} alt="" fill sizes="(min-width: 768px) 280px, 88px" className="object-cover" />
          </div>
        )}
      </article>
    </li>
  )
}
