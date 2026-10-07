import type { Metadata } from 'next'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { Section } from '@/components/ui/Section'
import { getMetodo, getPaginaMeta, getSobre } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().sobre
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/sobre' })
}

export default function SobrePage() {
  const sobre = getSobre()
  const { pilares } = sobre.comoTrabalhamos
  return (
    <>
      <Section labelledBy="sobre-h1">
        <h1 id="sobre-h1" className="text-4xl md:text-5xl">
          {sobre.titulo}
        </h1>
        <p className="mt-5 max-w-narrow text-lg">{sobre.descricao}</p>
      </Section>

      <Section divider labelledBy="metodo-h2">
        <h2 id="metodo-h2" className="text-3xl md:text-4xl">
          {sobre.metodo.titulo}
        </h2>
        <p className="mt-4 max-w-narrow text-lg">{sobre.metodo.intro}</p>
        <ol className="m-0 mt-8 flex flex-row list-none items-start gap-3 p-0 sm:gap-5">
          {getMetodo().map((etapa) => (
            <li
              key={etapa.nome}
              className="flex aspect-square min-w-0 max-w-[240px] flex-1 basis-0 flex-col items-center justify-center overflow-hidden rounded-card border border-border-subtle bg-surface-card p-3 text-center sm:p-6"
            >
              <h3 className="font-display leading-tight text-navy-900 text-[clamp(1rem,4.5vw,1.75rem)]">
                {etapa.nome}
              </h3>
              <p className="mt-2 text-[clamp(0.625rem,2vw,0.9375rem)] text-muted">{etapa.completo}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section divider labelledBy="como-trabalhamos-h2">
        <h2 id="como-trabalhamos-h2" className="text-3xl md:text-4xl">
          {sobre.comoTrabalhamos.titulo}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-3 font-ui">Pilares essenciais</h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {pilares.essenciais.map((p) => (
                <li key={p} className="rounded-card border border-border-subtle bg-surface-card p-5 font-heading text-xl text-heading">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-3 font-ui">Pilares técnicos</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {pilares.tecnicos.map((p) => (
                <li key={p} className="border-b border-border-subtle pb-2">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="navy" labelledBy="quem-faz-h2">
        <h2 id="quem-faz-h2" className="text-3xl md:text-4xl">
          {sobre.quemFaz.titulo}
        </h2>
        <p className="mt-4 max-w-narrow text-lg">{sobre.quemFaz.texto}</p>
        <dl className="m-0 mt-8 grid gap-5 md:grid-cols-3">
          {sobre.quemFaz.numeros.map((n) => (
            <div key={n.rotulo} className="rounded-card border border-navy-700 p-6">
              <dt className="eyebrow">{n.rotulo}</dt>
              <dd className="m-0 mt-2 font-heading text-2xl text-on-inverse">{n.valor}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ClosingCta origem="sobre" titulo="Vamos conversar sobre o seu negócio?" cta="Conversar no WhatsApp" />
    </>
  )
}
