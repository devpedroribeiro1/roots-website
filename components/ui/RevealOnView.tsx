'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Marca o bloco com `data-armed` ao montar e com `data-visible` quando ele entra
 * na tela, para o CSS animar a entrada. Sem JS, ou com movimento reduzido, o
 * conteúdo já aparece no estado final: a animação nunca esconde nada.
 */
export function RevealOnView({
  children,
  className,
  limiar = 0.45,
}: {
  children: ReactNode
  className?: string
  limiar?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.dataset.armed = ''
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada?.isIntersecting) return
        el.dataset.visible = ''
        observador.disconnect()
      },
      { threshold: limiar },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [limiar])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
