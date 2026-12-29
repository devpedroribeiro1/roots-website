import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getSolucoes, getSolucoesPagina } from '@/lib/content'

/** Seção 1: a tese em uma frase e um índice pela situação de quem lê, não pelo nome do serviço. */
export function SolucoesAbertura() {
  const { abertura } = getSolucoesPagina()
  return (
    <Section labelledBy="solucoes-h1">
      <div className="grid gap-9 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:sticky lg:top-[calc(76px+var(--space-7))] lg:col-span-7 lg:self-start">
          <h1 id="solucoes-h1" className="pagina-h1">
            {abertura.titulo.map((linha) => (
              <span key={linha} className="block">
                {linha}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg">{abertura.texto}</p>
          <div className="solucoes-cta mt-7">
            <WhatsAppButton origem="solucoes:abertura" variant="inverse" size="lg">
              {abertura.cta}
            </WhatsAppButton>
          </div>
        </div>

        <nav aria-labelledby="situacoes-titulo" className="min-w-0 lg:col-span-5">
          <h2 id="situacoes-titulo" className="text-2xl">
            {abertura.situacoesTitulo}
          </h2>
          <ul className="m-0 mt-5 list-none border-t border-border-subtle p-0">
            {getSolucoes().map((s) => (
              <li key={s.ancora} className="border-b border-border-subtle">
                <a
                  href={`#${s.ancora}`}
                  className="solucoes-situacao flex items-center justify-between gap-5 py-4 text-heading no-underline hover:text-heading"
                >
                  <span className="min-w-0">
                    <span className="block leading-normal">{s.situacao}</span>
                    <span className="mt-1 block font-heading text-xl leading-snug">{s.nome}</span>
                  </span>
                  <span className="solucoes-seta flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-gray-300">
                    <Icon name="arrow-right" size="sm" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  )
}
