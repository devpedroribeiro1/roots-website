import Image from 'next/image'
import { Section } from '@/components/ui/Section'
import { getResultadosTextos } from '@/lib/content'
import type { Cliente } from '@/lib/types'

/** Acima disto o resultado é uma frase, não um número: a escala desce para caber. */
const LIMITE_CURTO = 32

function Caso({ cliente: c, citacao, destaque }: { cliente: Cliente; citacao?: Cliente['depoimento']; destaque: boolean }) {
  const { casos } = getResultadosTextos()
  const resultado = c.resultado!.trim()
  const curto = resultado.length <= LIMITE_CURTO
  const contexto = [c.segmento, c.cidade].filter(Boolean).join(' · ')
  const autoria = [citacao?.autor?.trim(), citacao?.cargo?.trim()].filter(Boolean).join(', ')
  const escala = destaque
    ? curto
      ? 'text-[clamp(2.5rem,7vw,5rem)]'
      : 'text-3xl md:text-4xl'
    : curto
      ? 'text-3xl md:text-4xl'
      : 'text-2xl md:text-3xl'

  return (
    <li className="grid gap-6 border-t border-border-subtle py-8 md:grid-cols-12 md:py-9">
      <div className="min-w-0 md:col-span-7">
        <p className={`text-balance break-words font-heading leading-tight tracking-tightest text-heading ${escala}`}>
          {resultado}
        </p>
        {c.periodo && <p className="mt-3 text-gray-700">{c.periodo}</p>}
      </div>
      <div className="min-w-0 md:col-span-5">
        <Image src={c.logo} alt="" width={200} height={56} className="h-7 w-auto" />
        <h3 className="mt-4 text-2xl">{c.nome}</h3>
        {contexto && <p className="mt-1 text-gray-700">{contexto}</p>}
        {c.execucao && (
          <p className="mt-5">
            <span className="block font-semibold text-heading">{casos.execucao}</span>
            {c.execucao}
          </p>
        )}
        {citacao && (
          <figure className="m-0 mt-5 border-t border-border-subtle pt-5">
            <blockquote className="m-0">
              <p className="text-pretty font-heading text-lg leading-relaxed text-heading">
                “{citacao.texto.trim().replace(/^["“”«']+|["“”»']+$/g, '').trim()}”
              </p>
            </blockquote>
            {autoria && <figcaption className="mt-3 text-sm">{autoria}</figcaption>}
          </figure>
        )}
      </div>
    </li>
  )
}

/** Um resultado por cliente, com o contexto que permite acreditar nele. O primeiro vem em escala de manchete. */
export function Casos({ clientes, citacoes }: { clientes: Cliente[]; citacoes: Map<string, Cliente['depoimento']> }) {
  const { casos } = getResultadosTextos()
  return (
    <Section divider id="casos" labelledBy="casos-h2">
      <h2 id="casos-h2" className="text-balance text-3xl md:text-4xl">
        {casos.titulo}
      </h2>
      <ul className="m-0 mt-8 list-none p-0">
        {clientes.map((c, i) => (
          <Caso key={c.slug} cliente={c} citacao={citacoes.get(c.slug)} destaque={i === 0} />
        ))}
      </ul>
    </Section>
  )
}
