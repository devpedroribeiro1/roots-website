'use client'

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { EtapaRoots } from '@/lib/types'

type Tom = 'paper' | 'navy'

const ESTILOS: Record<
  Tom,
  {
    card: string
    cardAtivo: string
    letra: string
    letraAtiva: string
    palavra: string
    palavraAtiva: string
    fio: string
    fioAtivo: string
    painel: string
    texto: string
    letraPainel: string
  }
> = {
  paper: {
    card: 'border-border-subtle bg-surface-card hover:border-navy-400',
    cardAtivo: 'border-navy-900 bg-navy-900',
    letra: 'text-navy-900',
    letraAtiva: 'text-lime-500',
    palavra: 'text-muted',
    palavraAtiva: 'text-navy-200',
    fio: 'bg-gray-200',
    fioAtivo: 'bg-navy-900',
    painel: 'border-border-subtle bg-surface-card',
    texto: 'text-body',
    letraPainel: 'text-navy-600',
  },
  navy: {
    card: 'border-navy-700 bg-navy-800 hover:border-navy-400',
    cardAtivo: 'border-lime-500 bg-lime-500',
    letra: 'text-on-inverse',
    letraAtiva: 'text-navy-900',
    palavra: 'text-navy-200',
    palavraAtiva: 'text-navy-800',
    fio: 'bg-navy-700',
    fioAtivo: 'bg-lime-500',
    painel: 'border-navy-700 bg-navy-800',
    texto: 'text-navy-200',
    letraPainel: 'text-lime-500',
  },
}

/**
 * Painel interativo do Método ROOTS: uma letra por card, controle de teclado
 * tipo tablist. Um fio liga as letras e acende até a etapa ativa, para mostrar
 * que a ordem importa; o painel abaixo traz o detalhe. Só as letras trocam a etapa.
 */
export function RootsMethodExplainer({ etapas, tom = 'paper' }: { etapas: EtapaRoots[]; tom?: Tom }) {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const e = ESTILOS[tom]

  function focusTab(index: number) {
    const next = (index + etapas.length) % etapas.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  function onKeyDown(ev: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (ev.key === 'ArrowRight') {
      ev.preventDefault()
      focusTab(index + 1)
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault()
      focusTab(index - 1)
    } else if (ev.key === 'Home') {
      ev.preventDefault()
      focusTab(0)
    } else if (ev.key === 'End') {
      ev.preventDefault()
      focusTab(etapas.length - 1)
    }
  }

  if (etapas.length === 0) return null
  const total = etapas.length
  const etapaAtiva = etapas[active] ?? etapas[0]!

  return (
    <div className="roots-explainer" style={{ '--n': total, '--ativo': active } as CSSProperties}>
      <div className="relative">
        {/* fio que liga o centro da primeira letra ao da última; acende até a etapa ativa */}
        <span aria-hidden="true" className={`roots-fio ${e.fio}`} />
        <span aria-hidden="true" className={`roots-fio roots-fio-ativo ${e.fioAtivo}`} />

        <div role="tablist" aria-label="Método ROOTS" className="roots-letras relative grid">
          {etapas.map((etapa, i) => {
            const selected = i === active
            return (
              <button
                key={`${etapa.letra}-${i}`}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(ev) => onKeyDown(ev, i)}
                className={`flex aspect-square min-w-0 cursor-pointer flex-col items-center justify-center rounded-card border p-1 text-center transition-colors duration-base ease-standard sm:px-2 sm:py-4 ${
                  selected ? e.cardAtivo : e.card
                }`}
              >
                <span
                  className={`font-display text-[clamp(1.5rem,8vw,3.5rem)] leading-none transition-colors duration-base ease-standard ${
                    selected ? e.letraAtiva : e.letra
                  }`}
                >
                  {etapa.letra}
                </span>
                <span
                  className={`mt-2 hidden max-w-full truncate text-sm sm:block transition-colors duration-base ease-standard sm:mt-2 ${
                    selected ? e.palavraAtiva : e.palavra
                  }`}
                >
                  {etapa.palavra}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        key={active}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className={`roots-panel-enter mt-5 rounded-card border p-6 text-left sm:p-8 ${e.painel}`}
      >
        <h3 className="flex items-baseline gap-3 text-2xl md:text-3xl">
          <span className={`font-display ${e.letraPainel}`}>{etapaAtiva.letra}</span>
          <span>{etapaAtiva.palavra}</span>
        </h3>
        <p className={`mt-3 text-lg ${e.texto}`}>{etapaAtiva.explicacao}</p>
      </div>
    </div>
  )
}
