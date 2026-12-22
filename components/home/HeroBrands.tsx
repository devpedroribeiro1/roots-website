import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Cliente } from '@/lib/types'

/** Cada metade da faixa precisa cobrir telas largas para o loop de -50% não mostrar vão. */
const LOGOS_POR_METADE = 16

function Faixa({
  clientes,
  direcao,
  duracao,
  acessivel,
}: {
  clientes: Cliente[]
  direcao: 'left' | 'right'
  duracao: string
  acessivel: boolean
}) {
  const repeticoes = Math.max(1, Math.ceil(LOGOS_POR_METADE / clientes.length))
  const metade = Array.from({ length: repeticoes }, () => clientes).flat()
  const itens = [...metade, ...metade]
  return (
    <ul
      className="hero-marquee-track m-0 flex w-max list-none items-center p-0"
      data-direction={direcao}
      style={{ '--hero-marquee-duration': duracao } as CSSProperties}
      aria-hidden={acessivel ? undefined : true}
    >
      {itens.map((c, i) => (
        // Só a primeira ocorrência de cada logo é lida por leitores de tela.
        <li key={`${c.slug}-${i}`} className="shrink-0 px-6 md:px-7" aria-hidden={acessivel && i >= clientes.length ? true : undefined}>
          <Image src={c.logo} alt={c.nome} width={200} height={56} className="hero-logo h-6 w-auto md:h-7" />
        </li>
      ))}
    </ul>
  )
}

/** Duas faixas de marcas em sentidos opostos; nas bordas, os logos esmaecem e perdem foco. */
export function HeroBrands({ clientes, rotulo }: { clientes: Cliente[]; rotulo: string }) {
  const meio = Math.floor(clientes.length / 2)
  const deslocados = [...clientes.slice(meio), ...clientes.slice(0, meio)]
  return (
    <div role="group" aria-labelledby="hero-marcas" className="hero-rise pb-7 md:pb-8" style={{ '--hero-delay': '620ms' } as CSSProperties}>
      <p
        id="hero-marcas"
        className="mx-auto mb-5 flex w-full max-w-container items-center justify-center gap-4 px-gutter text-center font-ui text-xs font-semibold uppercase tracking-[0.22em] text-navy-200"
      >
        <span aria-hidden="true" className="hidden h-px flex-1 bg-navy-700 sm:block" />
        {rotulo}
        <span aria-hidden="true" className="hidden h-px flex-1 bg-navy-700 sm:block" />
      </p>
      <div className="hero-marquee relative flex flex-col gap-5 overflow-hidden">
        <Faixa clientes={clientes} direcao="left" duracao="70s" acessivel />
        <Faixa clientes={deslocados} direcao="right" duracao="85s" acessivel={false} />
        {(['left', 'right'] as const).map((lado) => (
          <span key={lado} aria-hidden="true" className="hero-edge" data-side={lado}>
            <span />
            <span />
            <span />
          </span>
        ))}
      </div>
    </div>
  )
}
