import type { AnaliseRoots, EtapaRoots } from '@/lib/types'

/**
 * Uma letra do ROOTS: a pergunta central em destaque, as de apoio e o
 * resultado (ao lado da pergunta em telas grandes, embaixo nas demais).
 * No celular, a letra e o fio ficam na margem esquerda; no desktop, na trilha.
 */
export function AnaliseLetra({
  analise,
  etapa,
  rotuloResultado,
}: {
  analise: AnaliseRoots
  etapa: EtapaRoots
  rotuloResultado: string
}) {
  return (
    <li id={analise.id} className="metodo-etapa scroll-mt-header">
      <span aria-hidden="true" className="metodo-etapa-letra font-display md:hidden">
        {etapa.letra}
      </span>
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-3xl">
          {etapa.palavra}{' '}
          <span className="font-ui text-base tracking-normal text-navy-200">{analise.ferramenta}</span>
        </h3>
        <div className="mt-5 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-9">
          <div className="min-w-0">
            <p className="text-balance font-heading text-2xl leading-snug text-lime-500 md:text-4xl">
              {analise.pergunta}
            </p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0 text-lg text-on-inverse md:mt-6">
              {analise.apoio.map((pergunta) => (
                <li key={pergunta}>{pergunta}</li>
              ))}
            </ul>
          </div>
          <dl className="m-0 mt-6 max-w-[36rem] border-t border-navy-700 pt-4 lg:mt-3">
            <dt className="text-sm font-semibold text-on-inverse">{rotuloResultado}</dt>
            <dd className="m-0 mt-1 text-navy-200">{analise.resultado}</dd>
          </dl>
        </div>
      </div>
    </li>
  )
}
