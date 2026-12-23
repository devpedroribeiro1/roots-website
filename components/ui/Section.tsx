import type { ReactNode } from 'react'

type Tone = 'paper' | 'navy' | 'lime'

const TONES: Record<Tone, string> = {
  paper: 'bg-surface-page text-body',
  navy: 'bg-surface-inverse text-on-inverse on-inverse',
  lime: 'bg-surface-accent text-on-accent',
}

export function Section({
  tone = 'paper',
  tight,
  divider,
  id,
  labelledBy,
  decoracao,
  className = '',
  children,
}: {
  tone?: Tone
  tight?: boolean
  divider?: boolean
  id?: string
  labelledBy?: string
  /** Elemento decorativo posicionado em relação à seção, atrás do conteúdo. */
  decoracao?: ReactNode
  /** Classes extras para a superfície da seção (ex.: um fundo especial). */
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${TONES[tone]} ${tight ? 'py-section-tight' : 'py-section'} ${divider ? 'border-t border-border-subtle' : ''} scroll-mt-header ${decoracao ? 'relative overflow-hidden' : ''} ${className}`}
    >
      {decoracao}
      <div className={`mx-auto w-full max-w-container px-gutter ${decoracao ? 'relative' : ''}`}>{children}</div>
    </section>
  )
}
