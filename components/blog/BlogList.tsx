import { ClosingCta } from '@/components/ui/ClosingCta'
import { Section } from '@/components/ui/Section'
import { getBlogTextos, getPostsPage } from '@/lib/content'
import { BlogVazio } from './BlogVazio'
import { Pagination } from './Pagination'
import { PostDestaque } from './PostDestaque'
import { PostLinha } from './PostLinha'

/** Lista do blog. A primeira página abre com o artigo mais recente em destaque. */
export async function BlogList({ page }: { page: number }) {
  const textos = getBlogTextos()
  const { items, totalPages } = await getPostsPage(page)
  const primeira = page === 1
  const destaque = primeira ? items[0] : undefined
  const linhas = destaque ? items.slice(1) : items

  return (
    <>
      <Section labelledBy="blog-h1">
        {primeira ? (
          <>
            <h1 id="blog-h1" className="pagina-h1 max-w-[56rem] text-balance">
              {textos.chamada}
            </h1>
            <p className="mt-5 max-w-narrow text-lg">{textos.descricao}</p>
          </>
        ) : (
          <h1 id="blog-h1" className="text-3xl md:text-4xl">
            {textos.titulo}, página {page}
          </h1>
        )}

        <div className={primeira ? 'mt-9 md:mt-10' : 'mt-8'}>
          {items.length === 0 ? (
            <BlogVazio />
          ) : (
            <>
              {destaque && <PostDestaque post={destaque} />}
              {linhas.length > 0 && (
                <ul className={`m-0 list-none border-b border-border-subtle p-0 ${destaque ? 'mt-9 md:mt-10' : ''}`}>
                  {linhas.map((p) => (
                    <PostLinha key={p.slug} post={p} />
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
        <Pagination page={page} totalPages={totalPages} />
      </Section>
      <ClosingCta
        origem="blog"
        titulo={textos.fechamentoTitulo}
        texto={textos.conviteTexto}
        cta={textos.conviteCta}
      />
    </>
  )
}
