import Link from 'next/link'
import { config, isPending } from '@/lib/config'
import { navLinks } from '@/lib/nav'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'

function ExternalOrText({ href, children }: { href: string; children: string }) {
  if (isPending(href)) return <span>{children}</span>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function InfoRow({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 text-lime-500">
        <Icon name={icon} size="sm" />
      </span>
      <span>{children}</span>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="on-inverse bg-surface-inverse text-on-inverse">
      <div className="mx-auto grid w-full max-w-container gap-8 px-gutter py-section-tight md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo variant="lime-on-navy" />
        </div>

        <div>
          <h2 className="eyebrow mb-4 font-ui">Contato</h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
            <InfoRow icon="phone">
              {isPending(config.telefone) ? (
                config.telefone
              ) : (
                <a href={`tel:${config.telefone.replace(/[^\d+]/g, '')}`}>{config.telefone}</a>
              )}
            </InfoRow>
            <InfoRow icon="mail">
              {isPending(config.email) ? (
                config.email
              ) : (
                <a href={`mailto:${config.email}`}>{config.email}</a>
              )}
            </InfoRow>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-4 font-ui">Navegue</h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <ExternalOrText href={config.instagramUrl}>Instagram</ExternalOrText>
            </li>
            <li>
              <ExternalOrText href={config.googleMeuNegocioUrl}>Google Meu Negócio</ExternalOrText>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-700">
        <div className="mx-auto flex w-full max-w-container flex-col gap-3 px-gutter py-5 text-xs text-navy-200 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {config.nomeFantasia}
          </p>
          <p className="flex gap-4">
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
            <span aria-hidden="true">·</span>
            <Link href="/termos-de-uso">Termos de uso</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
