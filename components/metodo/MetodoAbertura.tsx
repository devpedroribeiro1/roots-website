import { Section } from '@/components/ui/Section'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getOMetodo } from '@/lib/content'

/** Abertura: a frase-mãe do método e o índice das três fases, na ordem em que acontecem. */
export function MetodoAbertura() {
  const pagina = getOMetodo()

  return (
    <Section labelledBy="metodo-h1">
      <div className="grid gap-9 md:grid-cols-12 md:items-start md:gap-6">
        <div className="min-w-0 md:col-span-7">
          <h1 id="metodo-h1" className="pagina-h1 text-balance">
            {pagina.titulo}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg md:text-xl">{pagina.descricao}</p>
          <div className="mt-7">
            <WhatsAppButton origem="o-metodo:abertura" variant="inverse" size="lg">
              {pagina.cta}
            </WhatsAppButton>
          </div>
        </div>

        <nav aria-label={pagina.indiceRotulo} className="min-w-0 md:-mt-2 md:col-span-5 lg:col-span-4 lg:col-start-9">
          <ol className="m-0 list-none p-0">
            {pagina.fases.map((fase, i) => (
              <li key={fase.id}>
                <a
                  href={`#${fase.id}`}
                  className="metodo-indice-link flex min-h-[48px] items-baseline gap-4 border-b border-border-subtle py-4 text-heading no-underline"
                >
                  <span className="w-5 shrink-0 text-sm font-semibold tabular-nums">{i + 1}</span>
                  <span>
                    <span className="metodo-indice-nome block font-heading text-2xl leading-snug">{fase.nome}</span>
                    <span className="mt-1 block text-base text-body">{fase.arvore}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </Section>
  )
}
