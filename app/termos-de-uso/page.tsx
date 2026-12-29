import type { Metadata } from 'next'
import { DocumentoLegal } from '@/components/legal/DocumentoLegal'
import { config } from '@/lib/config'
import { getPaginaLegal } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: 'Termos de uso',
    description:
      'Termos de uso do site da Roots Marketing Digital: uso do site, propriedade intelectual, links externos, limitação de responsabilidade e legislação.',
    path: '/termos-de-uso',
  })
}

export default function TermosPage() {
  return (
    <DocumentoLegal
      pagina={getPaginaLegal('termos')}
      links={[
        { trecho: config.email, href: `mailto:${config.email}` },
        { trecho: 'política de privacidade', href: '/politica-de-privacidade' },
      ]}
      outro={{ titulo: getPaginaLegal('privacidade').titulo, href: '/politica-de-privacidade' }}
    />
  )
}
