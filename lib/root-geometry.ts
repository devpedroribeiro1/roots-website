/**
 * Geometria das raízes desenhadas no site: cada ramo é uma curva cúbica de Bézier
 * transformada num contorno afilado (cheio na origem, quase zero na ponta).
 */
export type Ponto = [number, number]
/** Curva cúbica de Bézier: início, dois controles, fim. */
export type Curva = [Ponto, Ponto, Ponto, Ponto]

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
export function contorno(curva: Curva, espessura: number): string {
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

export function centro([p0, p1, p2, p3]: Curva): string {
  return `M${p0.join(' ')}C${p1.join(' ')} ${p2.join(' ')} ${p3.join(' ')}`
}
