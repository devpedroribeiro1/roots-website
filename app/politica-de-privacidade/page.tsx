import type { Metadata } from 'next'
import { LegalPage } from '@/components/ui/LegalPage'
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
  return <LegalPage pagina={getPaginaLegal('privacidade')} />
}
