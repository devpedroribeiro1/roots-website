import { ButtonLink } from '@/components/ui/ButtonLink'
import { RootsMethodExplainer } from '@/components/method/RootsMethodExplainer'
import { Section } from '@/components/ui/Section'
import { getHome, getMetodoRoots } from '@/lib/content'
import { RaizDecorativa } from './RaizDecorativa'

/**
 * Seção 3: a resposta ao diagnóstico. A borda com a seção anterior funciona
 * como o chão; daqui para baixo estão as raízes, a estrutura que sustenta.
 */
export function MethodSummary() {
  const { metodo: textos } = getHome()
  return (
    <Section tone="navy" labelledBy="metodo-titulo" decoracao={<RaizDecorativa />}>
      <div className="mx-auto max-w-narrow text-center">
        <h2 id="metodo-titulo" className="text-balance text-3xl md:text-5xl">
          {textos.titulo}
        </h2>
        <p className="mt-5 text-balance text-lg text-navy-200">{textos.intro}</p>
      </div>
      <div className="mx-auto mt-9 max-w-narrow">
        <RootsMethodExplainer etapas={getMetodoRoots()} tom="navy" />
      </div>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/o-metodo" variant="outline-inverse" iconRight="arrow-right">
          {textos.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
