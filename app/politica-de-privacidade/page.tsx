import type { Metadata } from 'next'
import { DocumentoLegal } from '@/components/legal/DocumentoLegal'
import { config } from '@/lib/config'
import { getPaginaLegal } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: 'Política de privacidade',
    description: 'Como a Roots Marketing Digital trata dados pessoais e cookies, conforme a LGPD.',
    path: '/politica-de-privacidade',
  })
}

export default function PoliticaPage() {
  return (
    <DocumentoLegal
      pagina={getPaginaLegal('privacidade')}
      links={[{ trecho: config.email, href: `mailto:${config.email}` }]}
      outro={{ titulo: getPaginaLegal('termos').titulo, href: '/termos-de-uso' }}
    />
  )
}
