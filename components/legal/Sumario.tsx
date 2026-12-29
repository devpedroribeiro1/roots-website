import { Icon } from '@/components/ui/Icon'

export type ItemSumario = { id: string; titulo: string }

const ROTULO = 'Nesta página'

function Lista({ itens }: { itens: ItemSumario[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {itens.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className="legal-sumario-link">
            {item.titulo}
          </a>
        </li>
      ))}
    </ol>
  )
}

/** Fixo ao lado do texto no desktop; recolhido em <details> nativo abaixo disso, sem JavaScript. */
export function Sumario({ itens }: { itens: ItemSumario[] }) {
  return (
    <>
      <nav aria-label={ROTULO} className="legal-sumario-fixo hidden lg:block">
        <p className="mb-3 font-semibold text-heading">{ROTULO}</p>
        <Lista itens={itens} />
      </nav>
      <details className="legal-sumario-recolhido lg:hidden">
        <summary className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 font-semibold text-heading">
          {ROTULO}
          <Icon name="arrow-right" size="sm" />
        </summary>
        <nav aria-label={ROTULO} className="pb-4">
          <Lista itens={itens} />
        </nav>
      </details>
    </>
  )
}
