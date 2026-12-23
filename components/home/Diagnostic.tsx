import type { CSSProperties } from 'react'
import { RevealOnView } from '@/components/ui/RevealOnView'
import { Section } from '@/components/ui/Section'
import { getHome } from '@/lib/content'

/**
 * Seção 2: o leitor se reconhece nos sintomas, vê os suspeitos de sempre serem
 * riscados (algoritmo, verba, plataforma) e chega ao veredito: falta estrutura.
 * O Método ROOTS, na seção seguinte, é a resposta.
 */
export function Diagnostic() {
  const { diagnostico: d } = getHome()
  return (
    <Section labelledBy="diagnostico-titulo">
      <div className="grid gap-7 md:grid-cols-12 md:gap-6">
        <h2 id="diagnostico-titulo" className="text-balance text-3xl md:col-span-5 md:text-4xl">
          {d.titulo}
        </h2>
        <ul className="m-0 list-none border-t border-border-subtle p-0 md:col-span-7 md:col-start-6">
          {d.itens.map((item) => (
            <li key={item} className="flex items-baseline gap-4 border-b border-border-subtle py-5 text-lg text-heading md:text-xl">
              <span aria-hidden="true" className="h-px w-5 shrink-0 -translate-y-[0.3em] bg-navy-900" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <RevealOnView className="diagnostico-virada mt-11 md:mt-12">
        <p className="font-heading text-2xl leading-snug text-heading md:text-3xl">
          {d.suspeitosIntro}
          <span aria-hidden="true" className="mt-1 block">
            {d.suspeitos.map((s, i) => (
              <span key={s}>
                <span className="riscado text-gray-500" style={{ '--i': i } as CSSProperties}>
                  {s}
                </span>
                {i < d.suspeitos.length - 2 ? ', ' : i === d.suspeitos.length - 2 ? ' ou ' : '.'}
              </span>
            ))}
          </span>
          <span className="sr-only">{d.suspeitosLeitura}</span>
        </p>
        <p className="mt-7 text-balance font-heading text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] text-heading md:mt-8">
          {d.veredito} <span className="marca-texto">{d.vereditoDestaque}</span>
        </p>
        <p className="mt-5 max-w-narrow text-lg md:text-xl">{d.vereditoTexto}</p>
      </RevealOnView>
    </Section>
  )
}
