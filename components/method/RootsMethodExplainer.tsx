'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import type { EtapaRoots } from '@/lib/types'

/**
 * Painel interativo do Método ROOTS: uma letra por card, controle de teclado
 * tipo tablist, e o detalhe da etapa ativa aparece no painel abaixo.
 */
export function RootsMethodExplainer({ etapas }: { etapas: EtapaRoots[] }) {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function focusTab(index: number) {
    const next = (index + etapas.length) % etapas.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      focusTab(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      focusTab(index - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusTab(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusTab(etapas.length - 1)
    }
  }

  if (etapas.length === 0) return null
  const etapaAtiva = etapas[active] ?? etapas[0]!

  return (
    <div>
      <div role="tablist" aria-label="Método ROOTS" className="flex flex-row items-stretch gap-3 sm:gap-5">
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
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`relative flex aspect-square min-w-0 max-w-[144px] flex-1 basis-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-card border p-2 text-center transition-colors duration-base ease-standard sm:p-6 ${
                selected
                  ? 'border-navy-900 bg-navy-900'
                  : 'border-border-subtle bg-surface-card hover:border-navy-400'
              }`}
            >
              <span
                className={`font-display leading-none text-[clamp(1.5rem,9vw,3.75rem)] transition-colors duration-base ease-standard ${
                  selected ? 'text-lime-500' : 'text-navy-900'
                }`}
              >
                {etapa.letra}
              </span>
              <p
                className={`mt-1 truncate text-[clamp(0.5rem,2vw,0.875rem)] transition-colors duration-base ease-standard ${
                  selected ? 'text-navy-200' : 'text-muted'
                }`}
              >
                {etapa.palavra}
              </p>
              {selected && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-lime-500" />}
            </button>
          )
        })}
      </div>

      <div
        key={active}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="roots-panel-enter mt-5 rounded-card border border-border-subtle bg-surface-card p-6 sm:p-8"
      >
        <div aria-hidden="true" className="h-[3px] w-10 bg-lime-500" />
        <h3 className="mt-4 flex items-baseline gap-3 text-2xl text-heading">
          <span className="font-display text-navy-900">{etapaAtiva.letra}</span>
          <span>{etapaAtiva.palavra}</span>
        </h3>
        <p className="mt-3 max-w-narrow text-lg text-body">{etapaAtiva.explicacao}</p>
      </div>
    </div>
  )
}
