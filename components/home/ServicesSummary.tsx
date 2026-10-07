import { ButtonLink } from '@/components/ui/ButtonLink'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getHome, getServicos, getServicosIcones } from '@/lib/content'

export function ServicesSummary() {
  const { servicos: textos } = getHome()
  const icones = getServicosIcones()
  return (
    <Section divider labelledBy="servicos-titulo">
      <h2 id="servicos-titulo" className="text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <ul className="m-0 mt-8 list-none border-t border-border-subtle p-0">
        {getServicos().map((s, i) => (
          <li
            key={s.nome}
            className="grid gap-2 border-b border-border-subtle py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-6"
          >
            <h3 className="flex items-center gap-3 text-xl">
              <span className="text-navy-900">
                <Icon name={icones[i] ?? 'target'} size="lg" />
              </span>
              {s.nome}
            </h3>
            <p>{s.resumo}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ButtonLink href="/servicos" variant="outline" iconRight="arrow-right">
          {textos.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
