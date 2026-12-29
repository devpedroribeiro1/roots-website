import Link from 'next/link'
import { Fragment } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import type { PaginaLegal } from '@/lib/types'
import { Sumario } from './Sumario'

/** Trecho exato do texto que vira link. O texto em si nunca muda. */
export type LinkNoTexto = { trecho: string; href: string }

/** "Quais dados coletamos" vira "quais-dados-coletamos". */
function ancora(titulo: string) {
  return titulo
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function comLinks(texto: string, [link, ...demais]: LinkNoTexto[]): React.ReactNode {
  if (!link) return texto
  return texto.split(link.trecho).map((parte, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <Link href={link.href} className="break-words">
          {link.trecho}
        </Link>
      )}
      {comLinks(parte, demais)}
    </Fragment>
  ))
}

/** Documento para ler: data no topo (o próprio texto a cita ali), sumário e coluna de leitura estreita. */
export function DocumentoLegal({
  pagina,
  links,
  outro,
}: {
  pagina: PaginaLegal
  links: LinkNoTexto[]
  outro: { titulo: string; href: string }
}) {
  const secoes = pagina.secoes.map((s) => ({ ...s, id: ancora(s.titulo) }))
  return (
    <Section labelledBy="legal-h1">
      <h1 id="legal-h1" className="text-balance text-3xl md:text-4xl">
        {pagina.titulo}
      </h1>
      <p className="mt-4">Atualizado em: {pagina.atualizadoEm}</p>

      <div className="mt-7 grid gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:col-span-4">
          <Sumario itens={secoes} />
        </div>
        <div className="legal-texto min-w-0 lg:col-span-8">
          {secoes.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-titulo`} className="legal-secao">
              <h2 id={`${s.id}-titulo`} className="text-balance text-2xl">
                {s.titulo}
              </h2>
              {s.paragrafos.map((p) => (
                <p key={p} className="mt-4 text-pretty">
                  {comLinks(p, links)}
                </p>
              ))}
            </section>
          ))}
          <p className="legal-outro mt-9 border-t border-border-subtle pt-5">
            <Link href={outro.href} className="inline-flex min-h-[44px] items-center gap-2 font-semibold">
              {outro.titulo}
              <Icon name="arrow-right" size="sm" />
            </Link>
          </p>
        </div>
      </div>
    </Section>
  )
}
