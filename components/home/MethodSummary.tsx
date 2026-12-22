import { ButtonLink } from '@/components/ui/ButtonLink'
import { RootsMethodExplainer } from '@/components/method/RootsMethodExplainer'
import { Section } from '@/components/ui/Section'
import { getHome, getMetodoRoots } from '@/lib/content'

export function MethodSummary() {
  const { metodo: textos } = getHome()
  return (
    <Section divider labelledBy="metodo-titulo">
      <h2 id="metodo-titulo" className="text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <p className="mt-3 max-w-narrow text-lg text-muted">
        O Método ROOTS, em cinco etapas. Clique em cada letra para entender o que fazemos nela.
      </p>
      <div className="mt-8">
        <RootsMethodExplainer etapas={getMetodoRoots()} />
      </div>
      <div className="mt-8">
        <ButtonLink href="/o-metodo" variant="outline" iconRight="arrow-right">
          {textos.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
