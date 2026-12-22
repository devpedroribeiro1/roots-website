'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { navLinks } from '@/lib/nav'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = (href: string) =>
    `whitespace-nowrap font-ui text-sm font-semibold uppercase tracking-wide no-underline ${
      isActive(pathname, href) ? 'text-navy-900 underline underline-offset-8' : 'text-navy-600'
    } hover:text-navy-900`

  return (
    <header className="header-bar sticky top-0 z-40">
      <div className="mx-auto flex h-header w-full max-w-container items-center justify-between gap-5 px-gutter">
        <Link href="/" aria-label="Roots Marketing Digital, página inicial" className="flex">
          <Logo variant="navy-on-white" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(l.href)}
              aria-current={isActive(pathname, l.href) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
          <WhatsAppButton origem="cabecalho" size="sm" variant="inverse">
            Falar no WhatsApp
          </WhatsAppButton>
        </nav>

        <button
          type="button"
          className="inline-flex h-btn-md w-btn-md items-center justify-center rounded-pill border border-border-subtle text-navy-900 hover:bg-gray-100 lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="border-t border-border-subtle bg-surface-page px-gutter pb-5 pt-4 lg:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`${linkClass(l.href)} block py-3`}
                  aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-3">
            <WhatsAppButton origem="cabecalho-mobile" variant="inverse">
              Falar no WhatsApp
            </WhatsAppButton>
          </div>
        </nav>
      )}
    </header>
  )
}
