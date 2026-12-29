import { Section } from '@/components/ui/Section'
import { getResultadosTextos } from '@/lib/content'
import type { Cliente } from '@/lib/types'

/**
 * Os nomes em texto corrido e grande, separados por um ponto lime. O ponto vem
 * antes de cada nome e o que cairia no início de uma linha é cortado (ver CSS).
 * Sem depoimentos na página, assume o fundo navy, para que ela não perca o seu
 * momento forte. Sem nenhuma prova, `comTitulo` é falso: o título está no H1.
 */
export function ListaClientes({
  clientes,
  tom,
  comTitulo,
}: {
  clientes: Cliente[]
  tom: 'paper' | 'navy'
  comTitulo: boolean
}) {
  const { clientes: textos } = getResultadosTextos()
  const navy = tom === 'navy'
  // Segmento e cidade: ou todos os clientes têm os dois, ou nenhum mostra. Em um
  // nome só, a linha parece erro e desalinha o ritmo da lista.
  const comContexto = clientes.every((c) => c.segmento?.trim() && c.cidade?.trim())
  return (
    <Section tone={tom} divider={!navy} id="clientes" labelledBy={comTitulo ? 'clientes-h2' : 'resultados-h1'}>
      {comTitulo && (
        <h2 id="clientes-h2" className={`mb-7 text-balance text-3xl md:mb-8 ${navy ? 'md:text-5xl' : 'md:text-4xl'}`}>
          {textos.titulo}
        </h2>
      )}
      <div className="resultados-clientes">
        <ul className="resultados-clientes-lista list-none p-0">
          {clientes.map((c) => (
            <li key={c.slug} className="resultados-cliente">
              {comContexto && (
                <span className={`block text-sm ${navy ? 'text-navy-200' : 'text-gray-700'}`}>
                  {c.segmento} · {c.cidade}
                </span>
              )}
              <span className={`resultados-cliente-nome font-heading ${navy ? 'text-on-inverse' : 'text-heading'}`}>
                {c.nome}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
