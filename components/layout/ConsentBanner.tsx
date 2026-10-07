'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { hasConsent, saveConsent } from '@/lib/consent'
import { pushEvent } from '@/lib/tracking'
import { buttonClasses } from '@/components/ui/button-styles'

/** Aviso LGPD: um único botão, sem recusa, sem preferências, sem "X". */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(!hasConsent())
  }, [])

  if (!visible) return null

  const accept = () => {
    saveConsent()
    pushEvent({ event: 'cookie_consent_accepted' })
    setVisible(false)
  }

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="safe-banner fixed z-40 max-w-narrow rounded-card border border-border-subtle bg-surface-card p-4 text-sm text-body shadow-lg"
    >
      <p>
        Usamos cookies para melhorar sua experiência e medir o desempenho do site. Saiba mais na{' '}
        <Link href="/politica-de-privacidade">política de privacidade</Link>.
      </p>
      <div className="mt-3">
        <button type="button" onClick={accept} className={buttonClasses('inverse', 'sm')}>
          Aceitar cookies
        </button>
      </div>
    </div>
  )
}
