import type { CSSProperties } from 'react'
import type { Cliente } from '@/lib/types'
import { BrandMarqueeRow } from './BrandMarqueeRow'

/** Velocidade automática das faixas, em px/s: a de cima vai para a esquerda, a de baixo para a direita. */
const VELOCIDADE_CIMA = -22
const VELOCIDADE_BAIXO = 18

/**
 * Duas faixas de marcas em sentidos opostos, cada uma com marcas diferentes
 * (alternadas na ordem do Sanity). Com uma marca só, fica uma faixa.
 * Nas bordas, os logos esmaecem e perdem foco.
 */
export function HeroBrands({ clientes, rotulo }: { clientes: Cliente[]; rotulo: string }) {
  const cima = clientes.filter((_, i) => i % 2 === 0)
  const baixo = clientes.filter((_, i) => i % 2 === 1)
  return (
    <div role="group" aria-labelledby="hero-marcas" className="hero-rise pb-[clamp(16px,4.2svh,48px)]" style={{ '--hero-delay': '620ms' } as CSSProperties}>
      <p
        id="hero-marcas"
        className="mx-auto mb-[clamp(12px,2.4svh,24px)] flex w-full max-w-narrow items-center justify-center gap-4 px-gutter text-center font-ui text-xs font-semibold uppercase tracking-[0.22em] text-navy-200"
      >
        <span aria-hidden="true" className="hidden h-px flex-1 bg-navy-700 sm:block" />
        {rotulo}
        <span aria-hidden="true" className="hidden h-px flex-1 bg-navy-700 sm:block" />
      </p>
      <div className="hero-marquee relative mx-auto flex w-full max-w-narrow flex-col gap-[clamp(12px,2.6svh,24px)] overflow-hidden">
        <BrandMarqueeRow clientes={cima} velocidade={VELOCIDADE_CIMA} />
        {baixo.length > 0 && <BrandMarqueeRow clientes={baixo} velocidade={VELOCIDADE_BAIXO} />}
        {(['left', 'right'] as const).map((lado) => (
          <span key={lado} aria-hidden="true" className="hero-edge" data-side={lado}>
            <span />
            <span />
            <span />
          </span>
        ))}
      </div>
    </div>
  )
}
