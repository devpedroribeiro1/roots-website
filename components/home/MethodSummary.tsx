import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section } from '@/components/ui/Section'
import { getHome, getMetodoRoots } from '@/lib/content'

export function MethodSummary() {
  const { metodo: textos } = getHome()
  return (
    <Section divider labelledBy="metodo-titulo">
      <p className="eyebrow mb-3">Método ROOTS</p>
      <h2 id="metodo-titulo" className="text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <ol className="m-0 mt-8 flex flex-row list-none items-start gap-3 p-0 sm:gap-5">
        {getMetodoRoots().map((etapa, i) => (
          <li
            key={`${etapa.letra}-${i}`}
            className="flex aspect-square min-w-0 max-w-[144px] flex-1 basis-0 flex-col items-center justify-center overflow-hidden rounded-card border border-border-subtle bg-surface-card p-2 text-center sm:p-6"
          >
            <span className="font-display leading-none text-navy-900 text-[clamp(1.5rem,9vw,3.75rem)]">
              {etapa.letra}
            </span>
            <p className="mt-1 truncate text-[clamp(0.5rem,2vw,0.875rem)] text-muted sm:mt-2">
              {etapa.palavra}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <ButtonLink href="/sobre" variant="outline" iconRight="arrow-right">
          {textos.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
