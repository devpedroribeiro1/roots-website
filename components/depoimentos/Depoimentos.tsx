import Image from 'next/image'
import type { Depoimento } from '@/lib/types'
import { Estrelas } from './Estrelas'

const ORIGEM: Record<Depoimento['origem'], string> = {
  google: 'Avaliação no Google',
  outra: '',
}

/** As aspas são do layout; remove as que vierem digitadas no texto. */
function semAspas(texto: string) {
  return texto.trim().replace(/^["“”«']+|["“”»']+$/g, '').trim()
}

/** Acima disto o destaque deixa a escala de manchete, para não virar um paredão de texto. */
const LIMITE_MANCHETE = 280

/**
 * Quem disse e onde. Quando a pessoa representa um cliente cadastrado, o logo
 * da empresa vem ao lado e diz de qual empresa ela é.
 */
function Assinatura({ depoimento, grande }: { depoimento: Depoimento; grande?: boolean }) {
  const { autor, cliente, origem } = depoimento
  const linha2 = ORIGEM[origem]
  return (
    <div className="flex items-center gap-4">
      {cliente && (
        <>
          <Image
            src={cliente.logo}
            alt={cliente.nome}
            width={200}
            height={56}
            className={`logo-sobre-escuro w-auto shrink-0 ${grande ? 'h-6 md:h-8' : 'h-6'}`}
          />
          <span aria-hidden="true" className="w-px self-stretch bg-navy-700" />
        </>
      )}
      <div className="min-w-0">
        <p className={`font-ui font-semibold text-on-inverse ${grande ? 'text-base' : 'text-sm'}`}>{autor}</p>
        {linha2 && <p className="text-sm text-navy-200">{linha2}</p>}
      </div>
    </div>
  )
}

/** Um depoimento em escala de manchete; embaixo, quem disse e a prova (resultado do cliente) quando existir. */
export function DepoimentoDestaque({ depoimento }: { depoimento: Depoimento }) {
  const resultado = depoimento.cliente?.resultado?.trim()
  const periodo = depoimento.cliente?.periodo
  const escala =
    depoimento.texto.length > LIMITE_MANCHETE
      ? 'text-[clamp(1.375rem,2.2vw,2rem)] max-w-[30em]'
      : 'text-[clamp(1.5rem,2.9vw,2.5rem)] max-w-[22em]'
  return (
    <figure className="m-0">
      <Estrelas nota={depoimento.nota} grande className="mb-5" />
      <blockquote className="depoimento-citacao m-0">
        <p className={`text-pretty font-heading leading-snug text-on-inverse ${escala}`}>
          {semAspas(depoimento.texto)}
        </p>
      </blockquote>
      <figcaption className="mt-7 flex flex-wrap items-center gap-x-9 gap-y-5 md:mt-8">
        <Assinatura depoimento={depoimento} grande />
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
 * Os demais em grade: cada linha começa na mesma altura e as assinaturas se
 * alinham embaixo, mesmo com textos de tamanhos diferentes. O número de
 * colunas acompanha a quantidade.
 */
export function MuralDepoimentos({ depoimentos }: { depoimentos: Depoimento[] }) {
  if (depoimentos.length === 0) return null
  const colunas =
    depoimentos.length === 1 ? 'max-w-narrow' : depoimentos.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
  return (
    <ul className={`m-0 grid list-none gap-x-8 gap-y-8 p-0 md:gap-y-9 ${colunas}`}>
      {depoimentos.map((d) => (
        <li key={d.id} className="flex border-t border-navy-700 pt-6">
          <figure className="m-0 flex flex-1 flex-col">
            <Estrelas nota={d.nota} className="mb-4" />
            <blockquote className="depoimento-citacao m-0">
              <p className="text-pretty font-heading text-lg leading-relaxed text-on-inverse">{semAspas(d.texto)}</p>
            </blockquote>
            <figcaption className="mt-auto pt-6">
              <Assinatura depoimento={d} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
