/** Estrela de 24px; as cinco ficam lado a lado e a camada cheia é cortada pela nota. */
const ESTRELA =
  'M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z'

function Fileira({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 24" width="120" height="24" className={`block h-full w-auto ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={ESTRELA} transform={`translate(${i * 24} 0)`} />
      ))}
    </svg>
  )
}

/**
 * Nota da avaliação: cinco estrelas (preenchidas na proporção da nota, inclusive
 * meia estrela) e o número com uma casa decimal, como "5.0".
 */
export function Estrelas({
  nota,
  tom = 'escuro',
  grande = false,
  className = '',
}: {
  nota: number
  tom?: 'escuro' | 'claro'
  grande?: boolean
  className?: string
}) {
  const valor = Math.min(5, Math.max(0, nota))
  const texto = valor.toFixed(1)
  const cores =
    tom === 'escuro'
      ? { cheia: 'fill-lime-500', vazia: 'fill-navy-700', numero: 'text-on-inverse' }
      : { cheia: 'fill-navy-900', vazia: 'fill-gray-300', numero: 'text-heading' }
  return (
    <p role="img" aria-label={`Nota ${texto} de 5`} className={`m-0 flex items-center gap-3 ${className}`}>
      <span className={`relative inline-block ${grande ? 'h-5' : 'h-4'}`}>
        <Fileira className={cores.vazia} />
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(valor / 5) * 100}%` }}>
          <Fileira className={cores.cheia} />
        </span>
      </span>
      <span className={`font-ui font-semibold tabular-nums ${grande ? 'text-base' : 'text-sm'} ${cores.numero}`}>{texto}</span>
    </p>
  )
}
