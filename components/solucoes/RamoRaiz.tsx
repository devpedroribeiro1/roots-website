import { RevealOnView } from '@/components/ui/RevealOnView'
import { centro, contorno, type Curva } from '@/lib/root-geometry'

type Ramo = { curva: Curva; espessura: number }

/*
 * O ramo se solta do tronco acima do título, mergulha e termina em ponta fina
 * junto do nome. A altura da ponta é repetida em --ramo-ponta, no CSS.
 */
const LONGO = {
  largura: 60,
  altura: 56,
  ramos: [
    { curva: [[1, 0], [9, 14], [18, 40], [58, 46]], espessura: 4.4 },
    { curva: [[15.1, 23.3], [17, 32], [23, 40], [20, 51]], espessura: 2 },
  ] satisfies Ramo[],
}
/** Mobile: desenho próprio para o recuo de 24px, sem radícula. */
const CURTO = {
  largura: 20,
  altura: 24,
  ramos: [{ curva: [[0.5, 0], [3.5, 7], [6, 17], [19, 20]], espessura: 2.6 }] satisfies Ramo[],
}

function Desenho({ id, desenho, className }: { id: string; desenho: typeof LONGO; className: string }) {
  const { largura, altura, ramos } = desenho
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${largura} ${altura}`} width={largura} height={altura} className={className}>
      {ramos.map(({ curva, espessura }, i) => {
        const mascara = `${id}-${i}`
        return (
          <g key={mascara}>
            {/* traço largo que percorre a curva e revela a forma afilada */}
            <mask id={mascara} maskUnits="userSpaceOnUse" x="-6" y="-6" width={largura + 12} height={altura + 12}>
              <path d={centro(curva)} pathLength={1} fill="none" stroke="#fff" strokeWidth={espessura * 2.4} strokeLinecap="round" />
            </mask>
            <path d={contorno(curva, espessura)} fill="currentColor" mask={`url(#${mascara})`} />
          </g>
        )
      })}
    </svg>
  )
}

/** Ramo que brota do tronco e se desenha uma vez ao entrar na tela. Decorativo. */
export function RamoRaiz({ id }: { id: string }) {
  return (
    <RevealOnView className="solucoes-ramo">
      <Desenho id={`ramo-curto-${id}`} desenho={CURTO} className="block md:hidden" />
      <Desenho id={`ramo-longo-${id}`} desenho={LONGO} className="hidden md:block" />
    </RevealOnView>
  )
}
