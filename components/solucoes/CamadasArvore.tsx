import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section } from '@/components/ui/Section'
import { getMetodoRoots, getSolucoes, getSolucoesPagina } from '@/lib/content'

function Camada({ nome, frase, itens, raizes }: { nome: string; frase: string; itens: ReactNode[]; raizes?: boolean }) {
  return (
    <div className={`solucoes-camada grid gap-4 md:grid-cols-12 md:gap-6 ${raizes ? 'solucoes-camada-raizes' : ''}`}>
      <h3 className="solucoes-camada-nome text-3xl md:col-span-4 md:text-4xl lg:col-span-3">{nome}</h3>
      <div className="min-w-0 md:col-span-8 lg:col-span-9">
        <p className="text-pretty text-navy-200">{frase}</p>
        <ul className="m-0 mt-4 flex list-none flex-col gap-x-6 gap-y-2 p-0 font-heading text-xl leading-snug md:flex-row md:flex-wrap md:text-lg">
          {itens.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/**
 * Seção 3: a lógica da árvore, só com tipografia. As soluções são os frutos, a
 * mensagem é o tronco e o Método ROOTS, as raízes. A linha lime é o chão:
 * separa o que o público vê do que sustenta. As análises vêm de getMetodoRoots.
 */
export function CamadasArvore() {
  const { arvore } = getSolucoesPagina()
  const { frutos, tronco, raizes } = arvore

  return (
    <Section tone="navy" labelledBy="arvore-titulo">
      <h2 id="arvore-titulo" className="max-w-narrow text-balance text-3xl md:text-5xl">
        {arvore.titulo}
      </h2>
      <p className="mt-5 max-w-[40rem] text-pretty text-lg text-navy-200">{arvore.texto}</p>

      <div className="mt-9">
        <Camada
          nome={frutos.nome}
          frase={frutos.frase}
          itens={getSolucoes().map((s) => (
            <a key={s.ancora} href={`#${s.ancora}`} className="solucoes-fruto">
              {s.nome}
            </a>
          ))}
        />
        <Camada nome={tronco.nome} frase={tronco.frase} itens={tronco.itens} />
        <Camada nome={raizes.nome} frase={raizes.frase} itens={getMetodoRoots().map((e) => e.palavra)} raizes />
      </div>

      <div className="mt-6 md:mt-7">
        <ButtonLink href="/o-metodo" variant="outline-inverse" iconRight="arrow-right">
          {arvore.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
