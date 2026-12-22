import type { Metadata } from 'next'
import Image from 'next/image'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getClientes, getPaginaMeta, getResultadosTextos, getSites } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().resultados
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/resultados' })
}

/** Cada seção só aparece quando há conteúdo no Sanity para ela. */
export default async function ResultadosPage() {
  const textos = getResultadosTextos()
  const [clientes, sites] = await Promise.all([getClientes(), getSites()])
  const comResultado = clientes.filter((c) => c.resultado)
  const comDepoimento = clientes.filter((c) => c.depoimento?.texto)
  const vazio = comResultado.length === 0 && comDepoimento.length === 0 && sites.length === 0

  return (
    <>
      <Section labelledBy="resultados-h1">
        <h1 id="resultados-h1" className="text-4xl md:text-5xl">
          {textos.titulo}
        </h1>
        <p className="mt-5 max-w-narrow text-lg">{textos.descricao}</p>
        {vazio && <p className="mt-4 max-w-narrow text-muted">{textos.vazio}</p>}
      </Section>

      {comResultado.length > 0 && (
        <Section divider labelledBy="numeros-h2">
          <h2 id="numeros-h2" className="text-3xl md:text-4xl">
            {textos.numeros.titulo}
          </h2>
          <ul className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-2">
            {comResultado.map((c) => (
              <li
                key={c.slug}
                className="flex flex-col gap-5 rounded-card border border-border-subtle bg-surface-card p-6 md:p-8"
              >
                <Image src={c.logo} alt={`Logo ${c.nome}`} width={200} height={56} className="h-btn-md w-auto self-start" />
                <div className="rounded-md bg-surface-accent-soft p-4">
                  <p className="eyebrow mb-1 !text-navy-700">Resultado</p>
                  <p className="font-heading text-2xl text-heading md:text-3xl">{c.resultado}</p>
                  {c.periodo && <p className="mt-1 text-sm text-muted">{c.periodo}</p>}
                </div>
                <div>
                  <h3 className="text-xl">{c.nome}</h3>
                  {(c.segmento || c.cidade) && (
                    <p className="text-sm text-muted">{[c.segmento, c.cidade].filter(Boolean).join(' · ')}</p>
                  )}
                </div>
                {c.execucao && (
                  <div>
                    <p className="eyebrow mb-1">O que a Roots faz</p>
                    <p>{c.execucao}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {comDepoimento.length > 0 && (
        <Section tone="navy" labelledBy="depoimentos-h2">
          <h2 id="depoimentos-h2" className="text-3xl md:text-4xl">
            {textos.depoimentos.titulo}
          </h2>
          <ul className="m-0 mt-8 grid list-none gap-8 p-0 md:grid-cols-2">
            {comDepoimento.map((c) => (
              <li key={c.slug}>
                <figure className="m-0 border-l-strong border-lime-500 pl-5">
                  <blockquote className="m-0 font-heading text-xl text-on-inverse">“{c.depoimento!.texto}”</blockquote>
                  <figcaption className="mt-3 text-sm text-navy-200">
                    {[c.depoimento!.autor, c.depoimento!.cargo].filter(Boolean).join(' · ')}
                    <span className="eyebrow mt-1 block">{c.nome}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {sites.length > 0 && (
        <Section divider labelledBy="sites-h2">
          <h2 id="sites-h2" className="text-3xl md:text-4xl">
            {textos.sites.titulo}
          </h2>
          <ul className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-2">
            {sites.map((s) => (
              <li
                key={s.url}
                className="flex flex-col overflow-hidden rounded-card border border-border-subtle bg-surface-card"
              >
                <Image
                  src={s.imagem}
                  alt={s.imagemAlt || `Página inicial do site ${s.nome}`}
                  width={1200}
                  height={750}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full border-b border-border-subtle"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="eyebrow">
                    {[s.tipo, s.cliente?.segmento].filter(Boolean).join(' · ')}
                  </p>
                  <h3 className="text-2xl">{s.nome}</h3>
                  {s.descricao && <p>{s.descricao}</p>}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start pt-2 font-ui text-sm font-semibold"
                  >
                    {textos.sites.link}
                    <span className="sr-only">{s.nome} (abre em nova aba)</span>
                    <Icon name="arrow-up-right" size="sm" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <ClosingCta origem="resultados" titulo={textos.fechamento.titulo} cta={textos.fechamento.cta} />
    </>
  )
}
