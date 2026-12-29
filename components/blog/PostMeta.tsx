import { formatDate } from '@/lib/format'
import type { Post } from '@/lib/types'
import { dataCurta, minutosDeLeitura } from './texto'

/** Data, autor (opcional) e tempo de leitura. `emLinha`: versão da lista, com data curta e empilhada no desktop. */
export function PostMeta({
  post,
  comAutor = false,
  emLinha = false,
  className = '',
}: {
  post: Post
  comAutor?: boolean
  emLinha?: boolean
  className?: string
}) {
  return (
    <p className={`blog-meta text-sm text-body ${emLinha ? 'blog-meta-linha' : ''} ${className}`}>
      {post.data && (
        <time dateTime={post.data} className="whitespace-nowrap">
          {emLinha ? dataCurta(post.data) : formatDate(post.data)}
        </time>
      )}
      {comAutor && post.autor && <span>{post.autor}</span>}
      <span className="whitespace-nowrap">{minutosDeLeitura(post.conteudo)} min de leitura</span>
    </p>
  )
}
