import { Section } from './Section'
import { WhatsAppButton } from './WhatsAppButton'

/** Fechamento de página: faixa lime (uma por página) com botão navy. */
export function ClosingCta({
  origem,
  titulo,
  texto,
  cta,
}: {
  origem: string
  titulo: string
  texto?: string
  cta: string
}) {
  return (
    <Section tone="lime" labelledBy="fechamento-titulo" className="fechamento-surface">
      <div className="max-w-narrow">
        <h2 id="fechamento-titulo" className="text-3xl md:text-4xl">
          {titulo}
        </h2>
        {texto && <p className="mt-4 text-lg text-navy-900">{texto}</p>}
        <div className="mt-8">
          <WhatsAppButton origem={origem} variant="inverse" size="lg">
            {cta}
          </WhatsAppButton>
        </div>
      </div>
    </Section>
  )
}
