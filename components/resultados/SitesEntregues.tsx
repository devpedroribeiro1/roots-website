import Image from 'next/image'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getResultadosTextos } from '@/lib/content'
import type { Site } from '@/lib/types'

/** Endereço como se lê na barra do navegador; se vier malformado, mostra o que foi cadastrado. */
function dominio(url: string) {
  return URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, '') : url
}

/** A prova que se confere com um clique. O link do nome cobre o bloco inteiro. */
export function SitesEntregues({ sites }: { sites: Site[] }) {
  const { sites: textos } = getResultadosTextos()
  return (
    <Section divider id="sites" labelledBy="sites-h2">
      {/* /solucoes aponta para #sites-h2 */}
      <h2 id="sites-h2" className="scroll-mt-section text-balance text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <ul className="m-0 mt-8 grid list-none gap-x-6 gap-y-9 p-0 md:grid-cols-2">
        {sites.map((s, i) => {
          const grande = i === 0
          const contexto = [s.tipo, s.cliente?.segmento].filter(Boolean).join(' · ')
          return (
            <li
              key={s.url}
              className={`relative min-w-0 ${grande ? 'grid gap-5 md:col-span-2 md:grid-cols-12 md:items-end md:gap-6' : 'flex flex-col gap-5'}`}
            >
              <Image
                src={s.imagem}
                alt={s.imagemAlt || `Página inicial do site ${s.nome}`}
                width={1200}
                height={750}
                sizes={grande ? '(min-width: 1200px) 760px, (min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                className={`h-auto w-full rounded-card border border-border-subtle ${grande ? 'md:col-span-8' : ''}`}
              />
              <div className={`min-w-0 ${grande ? 'md:col-span-4' : ''}`}>
                <h3 className={grande ? 'text-2xl md:text-3xl' : 'text-2xl'}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resultados-site-link text-heading no-underline"
                  >
                    {s.nome}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </h3>
                <p className="mt-2 flex items-center gap-2 font-semibold text-heading">
                  <span className="min-w-0 break-words underline underline-offset-4">{dominio(s.url)}</span>
                  <Icon name="arrow-up-right" size="sm" />
                </p>
                {contexto && <p className="mt-2 text-gray-700">{contexto}</p>}
                {s.descricao && <p className="mt-3">{s.descricao}</p>}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
