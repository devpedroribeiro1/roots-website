'use client'

import { useEffect, useState, type CSSProperties } from 'react'

/**
 * ROOTS na vertical, fixo ao lado das análises (só em telas médias e grandes).
 * As letras acendem e o fio cresce conforme a leitura. Decorativo: os nomes das
 * análises estão nos títulos. Sem JS, ou com movimento reduzido, tudo fica aceso.
 */
export function TrilhaRoots({ letras, alvos }: { letras: string[]; alvos: string[] }) {
  /** null = sem acompanhamento da leitura, tudo aceso. */
  const [ativa, setAtiva] = useState<number | null>(null)
  const chave = alvos.join(' ')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ids = chave.split(' ')
    // a análise ativa é a que cruza uma linha a 45% da altura da janela
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setAtiva(ids.indexOf(entrada.target.id))
        }
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observador.observe(el)
    }
    setAtiva(0)
    return () => observador.disconnect()
  }, [chave])

  const ultima = letras.length - 1
  const limite = ativa ?? ultima

  return (
    <div
      aria-hidden="true"
      className="metodo-trilha hidden md:flex"
      style={{ '--progresso': ultima > 0 ? limite / ultima : 1 } as CSSProperties}
    >
      <span className="metodo-trilha-fio" />
      <span className="metodo-trilha-fio metodo-trilha-fio-aceso" />
      {letras.map((letra, i) => (
        <span key={`${letra}-${i}`} className="metodo-trilha-letra font-display">
          {letra}
          <span className="metodo-trilha-acesa" data-apagada={i > limite ? '' : undefined}>
            {letra}
          </span>
        </span>
      ))}
    </div>
  )
}
