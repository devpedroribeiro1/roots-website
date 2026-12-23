import { DepoimentoDestaque, MuralDepoimentos, filtrarComDepoimento } from '@/components/depoimentos/Depoimentos'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section } from '@/components/ui/Section'
import { getClientes, getHome } from '@/lib/content'

/** Na home cabem o destaque e mais seis; o restante fica na página Resultados. */
const LIMITE_MURAL = 6

/**
 * Credibilidade: o leitor ouve os clientes, com nome, cargo e empresa, em vez
 * de ouvir a Roots falar de si. O primeiro (o marcado como destaque no Sanity)
 * vem em escala de manchete; os demais, em mural.
 */
export async function ClientsSection() {
  const { clientes: textos } = getHome()
  const depoimentos = filtrarComDepoimento(await getClientes())
  if (depoimentos.length === 0) return null
  const [destaque, ...demais] = depoimentos
  const mural = demais.slice(0, LIMITE_MURAL)

  return (
    <Section tone="navy" id="clientes" labelledBy="clientes-titulo">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 id="clientes-titulo" className="text-balance text-3xl md:text-5xl">
          {textos.titulo}
        </h2>
        <span className="hidden md:block">
          <ButtonLink href="/resultados" variant="outline-inverse" iconRight="arrow-right">
            {textos.link}
          </ButtonLink>
        </span>
      </div>

      <div className="mt-9 md:mt-10">
        <DepoimentoDestaque cliente={destaque!} />
      </div>

      {mural.length > 0 && (
        <div className="mt-10 md:mt-11">
          <MuralDepoimentos clientes={mural} />
        </div>
      )}

      <div className="mt-6 md:hidden">
        <ButtonLink href="/resultados" variant="outline-inverse" iconRight="arrow-right">
          {textos.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
