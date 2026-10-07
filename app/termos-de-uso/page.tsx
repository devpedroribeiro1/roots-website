import type { Metadata } from 'next'
import { LegalPage } from '@/components/ui/LegalPage'
import { getPaginaLegal } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: 'Termos de uso',
    description: 'Termos de uso do site da Roots Marketing Digital.',
    path: '/termos-de-uso',
  })
}

export default function TermosPage() {
  return <LegalPage pagina={getPaginaLegal('termos')} />
}
