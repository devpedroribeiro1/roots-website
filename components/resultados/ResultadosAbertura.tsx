import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getResultadosTextos } from '@/lib/content'

type Props = {
  /** O que há para conferir, já em forma de frase. */
  provas: string[]
  temClientes: boolean
  /** Seções presentes na página. Com uma só, o índice não ajuda e some. */
  indice: { ancora: string; rotulo: string }[]
}

/** "a", "a e b", "a, b e c". */
const juntar = (itens: string[]) => itens.join(', ').replace(/, ([^,]*)$/, ' e $1')

export function ResultadosAbertura({ provas, temClientes, indice }: Props) {
  const { abertura, clientes } = getResultadosTextos()
  // sem nenhuma prova, o título da lista de clientes sobe para cá e dispensa o texto
  const soClientes = provas.length === 0 && temClientes
  const texto =
    provas.length > 0 ? `${abertura.veja} ${juntar(provas)}.` : soClientes ? null : abertura.semDados
  const comIndice = indice.length > 1

  return (
    <Section labelledBy="resultados-h1">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className={`min-w-0 ${comIndice ? 'lg:col-span-7' : 'lg:col-span-10'}`}>
          <h1 id="resultados-h1" className="pagina-h1 text-balance">
            {soClientes ? clientes.titulo : abertura.titulo}
          </h1>
          {texto && <p className="mt-5 max-w-[34rem] text-lg md:text-xl md:leading-normal">{texto}</p>}
        </div>
        {comIndice && (
          <nav aria-label={abertura.indiceRotulo} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <ul className="m-0 list-none border-t border-border-subtle p-0">
              {indice.map((item) => (
                <li key={item.ancora} className="border-b border-border-subtle">
                  <a
                    href={`#${item.ancora}`}
                    className="resultados-indice flex min-h-[48px] items-center justify-between gap-4 py-3 font-heading text-xl text-heading no-underline"
                  >
                    {item.rotulo}
                    <Icon name="arrow-right" size="sm" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </Section>
  )
}
