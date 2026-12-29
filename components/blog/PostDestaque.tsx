import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/lib/types'
import { PostMeta } from './PostMeta'

/** O artigo mais recente. Sem capa, o título ocupa a largura toda em escala maior. */
export function PostDestaque({ post }: { post: Post }) {
  const temCapa = Boolean(post.capa)
  return (
    <article className={`blog-item relative ${temCapa ? 'grid gap-5 md:grid-cols-12 md:items-center md:gap-6' : ''}`}>
      {temCapa && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-media bg-surface-sunken md:col-span-7">
          <Image src={post.capa} alt="" fill priority sizes="(min-width: 1200px) 670px, (min-width: 768px) 58vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className={temCapa ? 'min-w-0 md:col-span-5' : 'max-w-[56rem]'}>
        <h2 className={`blog-quebra text-balance text-3xl ${temCapa ? 'lg:text-4xl' : 'md:text-5xl'}`}>
          <Link href={`/blog/${post.slug}`} className="text-heading no-underline after:absolute after:inset-0">
            <span className="blog-titulo">{post.titulo}</span>
          </Link>
        </h2>
        {post.resumo && <p className="mt-4 line-clamp-4 max-w-[40rem] text-lg">{post.resumo}</p>}
        <PostMeta post={post} className="mt-5" />
      </div>
    </article>
  )
}
