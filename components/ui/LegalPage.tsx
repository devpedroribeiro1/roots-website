import { Section } from './Section'
import type { PaginaLegal } from '@/lib/types'

export function LegalPage({ pagina }: { pagina: PaginaLegal }) {
  return (
    <Section labelledBy="legal-h1">
      <div className="max-w-narrow">
        <h1 id="legal-h1" className="text-4xl md:text-5xl">
          {pagina.titulo}
        </h1>
        <p className="mt-3 text-sm text-muted">Atualizado em: {pagina.atualizadoEm}</p>
        {pagina.secoes.map((s) => (
          <section key={s.titulo} className="mt-8">
            <h2 className="mb-3 text-2xl">{s.titulo}</h2>
            {s.paragrafos.map((p) => (
              <p key={p} className="mb-4">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </Section>
  )
}
