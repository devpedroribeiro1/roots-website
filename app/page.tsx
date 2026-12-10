import type { Metadata } from 'next'
import { BrandStrip } from '@/components/home/BrandStrip'
import { ClientsSection } from '@/components/home/ClientsSection'
import { Diagnostic } from '@/components/home/Diagnostic'
import { FaqList } from '@/components/home/FaqList'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/home/HowItWorks'
import { MethodSummary } from '@/components/home/MethodSummary'
import { ServicesSummary } from '@/components/home/ServicesSummary'
import { JsonLd } from '@/components/seo/JsonLd'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { getFaq, getHome, getPaginaMeta } from '@/lib/content'
import { buildMetadata, faqJsonLd } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().inicio
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/', absoluteTitle: true })
}

export default async function HomePage() {
  const { fechamento } = getHome()
  const faqLd = faqJsonLd(await getFaq())
  return (
    <>
      <Hero />
      <BrandStrip />
      <Diagnostic />
      <MethodSummary />
      <ServicesSummary />
      <ClientsSection />
      <HowItWorks />
      <FaqList />
      <ClosingCta
        origem="inicio:fechamento"
        titulo={fechamento.titulo}
        texto={fechamento.texto}
        cta={fechamento.cta}
      />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  )
}
