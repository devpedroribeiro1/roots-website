'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Cliente } from '@/lib/types'
import { Icon } from '@/components/ui/Icon'
import { ClientCard } from './ClientCard'

const arrowClass =
  'inline-flex h-btn-md w-btn-md items-center justify-center rounded-pill border border-navy-400 text-on-inverse transition-colors duration-fast hover:bg-navy-700 disabled:cursor-not-allowed disabled:border-navy-700 disabled:text-navy-400 disabled:hover:bg-transparent'

/**
 * Um card por vez: CSS scroll-snap + IntersectionObserver para o indicador.
 * Teclado (← →) com o carrossel focado; swipe nativo no mobile.
 */
export function ClientsCarousel({ clientes }: { clientes: Cliente[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const slideRefs = useRef<Array<HTMLLIElement | null>>([])
  const [active, setActive] = useState(0)
  const total = clientes.length

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = slideRefs.current.indexOf(entry.target as HTMLLIElement)
            if (idx >= 0) setActive(idx)
          }
        }
      },
      { root: track, threshold: 0.6 },
    )
    slideRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [total])

  const goTo = useCallback(
    (index: number) => {
      const target = Math.min(Math.max(index, 0), total - 1)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      slideRefs.current[target]?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      })
    },
    [total],
  )

  if (total === 0) return null

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label="Clientes da Roots"
      tabIndex={0}
      className="rounded-card focus-visible:outline-offset-4"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          goTo(active + 1)
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          goTo(active - 1)
        }
      }}
    >
      <ul
        ref={trackRef}
        className="no-scrollbar m-0 flex list-none snap-x snap-mandatory overflow-x-auto p-0"
      >
        {clientes.map((c, i) => (
          <li
            key={c.slug}
            ref={(el) => {
              slideRefs.current[i] = el
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${total}`}
            className="w-full shrink-0 snap-start px-px"
          >
            <ClientCard cliente={c} />
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 flex max-w-narrow items-center justify-between gap-4">
        <button
          type="button"
          className={arrowClass}
          aria-label="Cliente anterior"
          disabled={active === 0}
          onClick={() => goTo(active - 1)}
        >
          <Icon name="arrow-left" />
        </button>

        <div className="flex items-center gap-3">
          <ul aria-hidden="true" className="m-0 flex list-none gap-2 p-0">
            {clientes.map((c, i) => (
              <li
                key={c.slug}
                className={`h-2 w-2 rounded-pill ${i === active ? 'bg-lime-500' : 'bg-navy-600'}`}
              />
            ))}
          </ul>
          <p aria-live="polite" className="text-sm text-navy-200">
            {active + 1} de {total}
          </p>
        </div>

        <button
          type="button"
          className={arrowClass}
          aria-label="Próximo cliente"
          disabled={active === total - 1}
          onClick={() => goTo(active + 1)}
        >
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  )
}
