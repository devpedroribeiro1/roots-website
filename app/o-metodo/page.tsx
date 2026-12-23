import type { Metadata } from 'next'
import { RootsMethodExplainer } from '@/components/method/RootsMethodExplainer'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { Section } from '@/components/ui/Section'
import { getMetodoRoots, getOMetodo, getPaginaMeta } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().oMetodo
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/o-metodo' })
}

export default function OMetodoPage() {
  const pagina = getOMetodo()
  const { pilares } = pagina.comoTrabalhamos
  return (
    <>
      <Section labelledBy="metodo-h1">
        <h1 id="metodo-h1" className="text-4xl md:text-5xl">
          {pagina.titulo}
        </h1>
        <p className="mt-5 max-w-narrow text-lg">{pagina.descricao}</p>
        <p className="mt-4 max-w-narrow text-lg">{pagina.metodoIntro}</p>
        <div className="mt-8 max-w-narrow">
          <RootsMethodExplainer etapas={getMetodoRoots()} />
        </div>
      </Section>

      <Section divider labelledBy="como-trabalhamos-h2">
        <h2 id="como-trabalhamos-h2" className="text-3xl md:text-4xl">
          {pagina.comoTrabalhamos.titulo}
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
          {pagina.quemFaz.titulo}
        </h2>
        <p className="mt-4 max-w-narrow text-lg">{pagina.quemFaz.texto}</p>
        <dl className="m-0 mt-8 grid gap-5 md:grid-cols-3">
          {pagina.quemFaz.numeros.map((n) => (
            <div key={n.rotulo} className="rounded-card border border-navy-700 p-6">
              <dt className="eyebrow">{n.rotulo}</dt>
              <dd className="m-0 mt-2 font-heading text-2xl text-on-inverse">{n.valor}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ClosingCta origem="o-metodo" titulo="Vamos conversar sobre o seu negócio?" cta="Conversar no WhatsApp" />
    </>
  )
}
