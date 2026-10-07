import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/format'
import type { Post } from '@/lib/types'

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-border-subtle bg-surface-card transition-transform duration-base hover:-translate-y-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/9] w-full bg-surface-sunken">
        <Image
          src={post.capa}
          alt=""
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <time dateTime={post.data} className="eyebrow">
          {formatDate(post.data)}
        </time>
        <h2 className="text-xl">
          <Link href={`/blog/${post.slug}`} className="text-heading no-underline after:absolute after:inset-0 hover:text-navy-600">
            {post.titulo}
          </Link>
        </h2>
        <p className="line-clamp-2">{post.resumo}</p>
      </div>
    </article>
  )
}
