import { ButtonLink } from '@/components/ui/ButtonLink'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { Section } from '@/components/ui/Section'
import { getHome } from '@/lib/content'

export function Hero() {
  const { hero } = getHome()
  return (
    <Section tone="navy" tight labelledBy="hero-titulo">
      <div className="max-w-narrow">
        <h1 id="hero-titulo" className="text-4xl leading-tight md:text-5xl">
          {hero.titulo}
        </h1>
        <p className="mt-5 text-lg text-navy-200">{hero.subtitulo}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton origem="inicio:hero" variant="primary" size="lg">
            {hero.ctaPrincipal}
          </WhatsAppButton>
          <ButtonLink href="/resultados" variant="outline-inverse" size="lg">
            {hero.ctaSecundario}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
