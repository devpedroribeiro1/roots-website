import Link from 'next/link'
import { Fragment } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getSites, getSolucoes, getSolucoesPagina } from '@/lib/content'
import { RamoRaiz } from './RamoRaiz'

/**
 * Seção 2: as soluções como ramos de um mesmo tronco. O tronco nasce na linha
 * que divide as seções (o chão) e termina no ramo da última solução.
 */
export async function SolucoesLista() {
  const { lista } = getSolucoesPagina()
  const solucoes = getSolucoes()
  const temSites = (await getSites()).length > 0

  return (
    <Section divider labelledBy="solucoes-lista-titulo">
      <div className="solucoes-tronco solucoes-tronco-topo">
        <h2 id="solucoes-lista-titulo" className="text-balance text-3xl md:text-4xl">
          {lista.titulo}
        </h2>
      </div>

      <ul className="m-0 list-none p-0">
        {solucoes.map((s) => {
          const parceiras = solucoes.filter((outra) => s.juntoCom.includes(outra.nome))
          return (
            <li key={s.ancora} id={s.ancora} className="solucoes-tronco solucoes-item scroll-mt-header">
              <RamoRaiz id={s.ancora} />
              <div className="grid gap-6 md:grid-cols-12">
                <div className="min-w-0 md:col-span-7">
                  <h3 className="text-[1.5rem] md:text-2xl lg:text-3xl">{s.nome}</h3>
                  <p className="mt-4 max-w-[32rem] text-pretty text-lg md:text-xl md:leading-normal">{s.resolve}</p>
                </div>
                <div className="min-w-0 md:col-span-5 lg:col-span-4 lg:col-start-9">
                  <p className="font-semibold text-heading">{lista.inclui}</p>
                  <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
                    {s.inclui.map((item) => (
                      <li key={item} className="flex items-start gap-3 leading-normal">
                        <span className="mt-1 text-navy-600">
                          <Icon name="check" size="sm" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {s.ancora === 'sites' && temSites && (
                    <Link
                      href="/resultados#sites-h2"
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold"
                    >
                      {lista.linkSites}
                      <Icon name="arrow-right" size="sm" />
                    </Link>
                  )}
                </div>
              </div>
              <p className="mt-6 border-t border-border-subtle pt-4 text-sm">
                {lista.juntoCom}{' '}
                {parceiras.length === 0
                  ? lista.juntoTodas
                  : parceiras.map((p, i) => (
                      <Fragment key={p.ancora}>
                        {i > 0 && (i === parceiras.length - 1 ? ' e ' : ', ')}
                        <a href={`#${p.ancora}`} className="solucoes-elo font-semibold">
                          {p.nome}
                        </a>
                      </Fragment>
                    ))}
                . {s.juntoFrase}
              </p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
