import Image from 'next/image'
import type { Cliente } from '@/lib/types'

type Depoimento = NonNullable<Cliente['depoimento']>
export type ClienteComDepoimento = Cliente & { depoimento: Depoimento }

/** Só entram clientes com texto de depoimento preenchido no Sanity. */
export function filtrarComDepoimento(clientes: Cliente[]): ClienteComDepoimento[] {
  return clientes.filter((c): c is ClienteComDepoimento => Boolean(c.depoimento?.texto?.trim()))
}

/** As aspas são do layout; remove as que vierem digitadas no texto. */
function semAspas(texto: string) {
  return texto.trim().replace(/^["“”«']+|["“”»']+$/g, '').trim()
}

/**
 * Quem fala e de onde: logo da empresa ao lado da pessoa e do cargo. Sem autor,
 * a empresa assume a primeira linha. O nome da empresa está no texto, então o logo é decorativo.
 */
function Assinatura({ cliente, grande }: { cliente: ClienteComDepoimento; grande?: boolean }) {
  const { autor, cargo } = cliente.depoimento
  const linha1 = autor?.trim() || cliente.nome
  const linha2 = autor?.trim()
    ? [cargo?.trim(), cliente.nome].filter(Boolean).join(', ')
    : [cliente.segmento, cliente.cidade].filter(Boolean).join(' · ')
  return (
    <div className="flex items-center gap-4">
      <Image
        src={cliente.logo}
        alt=""
        width={200}
        height={56}
        className={`logo-sobre-escuro w-auto shrink-0 ${grande ? 'h-6 md:h-8' : 'h-6'}`}
      />
      <span aria-hidden="true" className="w-px self-stretch bg-navy-700" />
      <div className="min-w-0">
        <p className={`font-ui font-semibold text-on-inverse ${grande ? 'text-base' : 'text-sm'}`}>{linha1}</p>
        {linha2 && <p className="text-sm text-navy-200">{linha2}</p>}
      </div>
    </div>
  )
}

/** Um depoimento em escala de manchete; embaixo, quem disse e a prova (resultado) quando existir. */
export function DepoimentoDestaque({ cliente }: { cliente: ClienteComDepoimento }) {
  const { resultado, periodo } = cliente
  return (
    <figure className="m-0">
      <blockquote className="depoimento-citacao m-0">
        <p className="max-w-[22em] text-pretty font-heading text-[clamp(1.5rem,2.9vw,2.5rem)] leading-snug text-on-inverse">
          {semAspas(cliente.depoimento.texto)}
        </p>
      </blockquote>
      <figcaption className="mt-7 flex flex-wrap items-center gap-x-9 gap-y-5 md:mt-8">
        <Assinatura cliente={cliente} grande />
        {resultado && (
          <p>
            <span className="font-heading text-2xl leading-tight text-lime-500">{resultado}</span>
            {periodo && <span className="ml-3 whitespace-nowrap text-sm text-navy-200">{periodo}</span>}
          </p>
        )}
      </figcaption>
    </figure>
  )
}

/**
 * Os demais em colunas corridas (alturas livres, como depoimentos reais têm
 * tamanhos diferentes). O número de colunas acompanha a quantidade.
 */
export function MuralDepoimentos({ clientes }: { clientes: ClienteComDepoimento[] }) {
  if (clientes.length === 0) return null
  const colunas =
    clientes.length === 1 ? 'max-w-narrow' : clientes.length === 2 ? 'md:columns-2' : 'md:columns-2 lg:columns-3'
  return (
    <ul className={`m-0 list-none gap-x-8 p-0 ${colunas}`}>
      {clientes.map((c) => (
        <li key={c.slug} className="mb-8 break-inside-avoid border-t border-navy-700 pt-6 md:mb-9">
          <figure className="m-0">
            <blockquote className="depoimento-citacao m-0">
              <p className="text-pretty font-heading text-lg leading-relaxed text-on-inverse">
                {semAspas(c.depoimento.texto)}
              </p>
            </blockquote>
            <figcaption className="mt-6">
              <Assinatura cliente={c} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
