import type { Metadata } from 'next'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getPaginaMeta, getServicos, getServicosIcones, getServicosTitulo } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().servicos
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/servicos' })
}

export default function ServicosPage() {
  const icones = getServicosIcones()
  return (
    <>
      <Section labelledBy="servicos-h1">
        <h1 id="servicos-h1" className="max-w-narrow text-4xl md:text-5xl">
          {getServicosTitulo()}
        </h1>
        <ul className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-2">
          {getServicos().map((s, i) => (
            <li key={s.nome} className="rounded-card border border-border-subtle bg-surface-card p-8">
              <span className="text-navy-900">
                <Icon name={icones[i] ?? 'target'} size="lg" />
              </span>
              <h2 className="mt-4 text-2xl">{s.nome}</h2>
              <p className="eyebrow mb-2 mt-4">Inclui</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {s.inclui.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 text-navy-900">
                      <Icon name="check" size="sm" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta origem="servicos" titulo="Vamos conversar sobre o seu negócio?" cta="Conversar no WhatsApp" />
    </>
  )
}
