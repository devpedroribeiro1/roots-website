import type { CSSProperties } from 'react'

type Ponto = [number, number]
/** Curva cúbica de Bézier: início, dois controles, fim. */
type Curva = [Ponto, Ponto, Ponto, Ponto]

type Ramo = {
  curva: Curva
  /** Espessura na origem, em unidades do viewBox; afina até virar fio na ponta. */
  espessura: number
  /** Quando o ramo começa a crescer, em ms depois do início da animação. */
  atraso: number
  duracao: number
}

const LARGURA = 240
const ALTURA = 40

/*
 * Um fio principal nasce sob o "c" e corre até o ponto final, descendo de leve;
 * as radículas brotam dele e descem para a terra. Cada radícula começa quando a
 * ponta do fio principal passa pelo ponto de onde ela sai.
 */
const RAMOS: Ramo[] = [
  // fio principal
  { curva: [[4, 6], [70, 0], [140, 18], [236, 12]], espessura: 3.6, atraso: 0, duracao: 1200 },
  // raiz curta na origem, descendo para trás
  { curva: [[12, 5.4], [10, 11], [8, 17], [3, 23]], espessura: 1.7, atraso: 15, duracao: 520 },
  // primeira radícula e sua ramificação
  { curva: [[62, 5.6], [69, 11], [74, 22], [91, 31]], espessura: 2.6, atraso: 105, duracao: 820 },
  { curva: [[72, 16], [78, 20], [85, 22], [97, 22.5]], espessura: 1.3, atraso: 420, duracao: 520 },
  // segunda radícula
  { curva: [[130, 10.6], [135, 18], [132, 27], [140, 37]], espessura: 2.3, atraso: 255, duracao: 820 },
  // terceira, curta, perto da ponta
  { curva: [[186, 13.2], [192, 16.5], [198, 21], [209, 24]], espessura: 1.5, atraso: 445, duracao: 560 },
]

function ponto([p0, p1, p2, p3]: Curva, t: number): Ponto {
  const u = 1 - t
  const a = u * u * u
  const b = 3 * u * u * t
  const c = 3 * u * t * t
  const d = t * t * t
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]
}

function tangente([p0, p1, p2, p3]: Curva, t: number): Ponto {
  const u = 1 - t
  const x = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0])
  const y = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
  const n = Math.hypot(x, y) || 1
  return [x / n, y / n]
}

/** Contorno afilado ao redor da curva: cheio na origem, ponta quase zero. */
function contorno(curva: Curva, espessura: number): string {
  const AMOSTRAS = 40
  const esquerda: Ponto[] = []
  const direita: Ponto[] = []
  for (let i = 0; i <= AMOSTRAS; i++) {
    const t = i / AMOSTRAS
    const [x, y] = ponto(curva, t)
    const [tx, ty] = tangente(curva, t)
    // nasce arredondado, engrossa rápido e afina devagar até a ponta
    const meia = (espessura / 2) * Math.min(1, 0.55 + t * 9) * Math.pow(1 - t, 0.6) + 0.1
    esquerda.push([x - ty * meia, y + tx * meia])
    direita.push([x + ty * meia, y - tx * meia])
  }
  const pts = [...esquerda, ...direita.reverse()]
  return `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`
}

function centro([p0, p1, p2, p3]: Curva): string {
  return `M${p0.join(' ')}C${p1.join(' ')} ${p2.join(' ')} ${p3.join(' ')}`
}

const RAMOS_DESENHADOS = RAMOS.map((r, i) => ({ ...r, id: `hero-raiz-${i}`, forma: contorno(r.curva, r.espessura), guia: centro(r.curva) }))

/** Raiz que cresce sob a última palavra do destaque da Hero. Decorativa. */
export function RootFlourish({ inicio = 700 }: { inicio?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      className="hero-root pointer-events-none absolute left-[-2%] top-[84%] w-[104%] overflow-visible text-lime-500"
    >
      <defs>
        {RAMOS_DESENHADOS.map((r) => (
          <mask key={r.id} id={r.id} maskUnits="userSpaceOnUse" x="-10" y="-10" width={LARGURA + 20} height={ALTURA + 20}>
            {/* traço largo que percorre a curva e revela a forma afilada aos poucos */}
            <path
              d={r.guia}
              pathLength={1}
              fill="none"
              stroke="#fff"
              strokeWidth={r.espessura * 2.4}
              strokeLinecap="round"
              style={{ '--raiz-atraso': `${inicio + r.atraso}ms`, '--raiz-duracao': `${r.duracao}ms` } as CSSProperties}
            />
          </mask>
        ))}
      </defs>
      {RAMOS_DESENHADOS.map((r, i) => (
        <path key={r.id} d={r.forma} fill="currentColor" mask={`url(#${r.id})`} opacity={i === 0 ? 1 : 0.9} />
      ))}
    </svg>
  )
}
