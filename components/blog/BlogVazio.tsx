import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { getBlogTextos } from '@/lib/content'

/** Sem artigos: diz isso com clareza e oferece dois caminhos, no desenho das linhas de artigo. */
export function BlogVazio() {
  const { vazio } = getBlogTextos()
  return (
    <div>
      <h2 className="text-balance text-3xl md:text-4xl">{vazio.titulo}</h2>
      <p className="mt-4 text-lg">{vazio.texto}</p>
      <ul className="m-0 mt-7 list-none border-b border-border-subtle p-0">
        {vazio.caminhos.map((c) => (
          <li key={c.href} className="blog-item relative flex items-center justify-between gap-5 border-t border-border-subtle py-6">
            <div className="min-w-0">
              <h3 className="text-xl leading-snug md:text-2xl">
                <Link href={c.href} className="text-heading no-underline after:absolute after:inset-0">
                  <span className="blog-titulo">{c.nome}</span>
                </Link>
              </h3>
              <p className="mt-2">{c.resumo}</p>
            </div>
            <span className="text-heading">
              <Icon name="arrow-right" size="lg" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
