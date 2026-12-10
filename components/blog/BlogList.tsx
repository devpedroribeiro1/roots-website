import { Section } from '@/components/ui/Section'
import { getBlogTextos, getPostsPage } from '@/lib/content'
import { Pagination } from './Pagination'
import { PostCard } from './PostCard'

export async function BlogList({ page }: { page: number }) {
  const textos = getBlogTextos()
  const { items, totalPages } = await getPostsPage(page)
  return (
    <Section labelledBy="blog-h1">
      <h1 id="blog-h1" className="text-4xl md:text-5xl">
        {textos.titulo}
      </h1>
      <p className="mt-4 max-w-narrow text-lg">{textos.descricao}</p>
      {items.length === 0 ? (
        <p className="mt-8 rounded-card border border-border-subtle bg-surface-card p-6">{textos.vazio}</p>
      ) : (
        <ul className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.slug} className="relative">
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      )}
      <Pagination page={page} totalPages={totalPages} />
    </Section>
  )
}
