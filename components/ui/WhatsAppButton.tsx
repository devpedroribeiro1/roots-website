'use client'

import { trackWhatsAppClick } from '@/lib/tracking'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './button-styles'
import { Icon, type IconName } from './Icon'
import type { ReactNode } from 'react'

type Props = {
  /** Identifica de onde veio o lead, ex.: "servicos", "artigo:titulo-do-post" */
  origem: string
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
  ariaLabel?: string
  icon?: IconName
}

/** Todo botão de WhatsApp do site passa por aqui: URL via helper + evento no dataLayer. */
export function WhatsAppButton({
  origem,
  variant,
  size,
  children,
  className,
  ariaLabel,
  icon = 'message-circle',
}: Props) {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(origem)}
      className={className ?? buttonClasses(variant, size)}
    >
      {children}
      {!className && <Icon name={icon} size={size === 'lg' ? 'lg' : 'sm'} />}
    </a>
  )
}
