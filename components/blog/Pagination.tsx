import Link from 'next/link'

const hrefFor = (n: number) => (n === 1 ? '/blog' : `/blog/pagina/${n}`)

/** Números mostrados: todos até 7 páginas; acima disso, pontas e vizinhas da atual, com lacunas (null). */
function numeros(page: number, total: number): Array<number | null> {
  const todas = Array.from({ length: total }, (_, i) => i + 1)
  if (total <= 7) return todas
  const visiveis = todas.filter((n) => n === 1 || n === total || Math.abs(n - page) <= 1)
  return visiveis.flatMap((n, i) => (i > 0 && n - visiveis[i - 1]! > 1 ? [null, n] : [n]))
}

const ITEM =
  'inline-flex h-btn-md min-w-[44px] items-center justify-center rounded-pill border px-4 text-sm font-semibold no-underline transition-colors duration-fast'
const NEUTRO = 'border-border-subtle text-navy-900 hover:border-navy-900 hover:text-navy-900'

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Paginação do blog" className="mt-8 flex items-center justify-between gap-4">
      <span className="flex-1">
        {page > 1 && (
          <Link href={hrefFor(page - 1)} rel="prev" className={`${ITEM} ${NEUTRO}`}>
            Anterior
          </Link>
        )}
      </span>
      <span className="text-sm sm:hidden">
        Página {page} de {totalPages}
      </span>
      <ul className="m-0 hidden list-none items-center gap-2 p-0 sm:flex">
        {numeros(page, totalPages).map((n, i) =>
          n === null ? (
            <li key={`lacuna-${i}`} aria-hidden="true" className="px-1">
              …
            </li>
          ) : (
            <li key={n}>
              <Link
                href={hrefFor(n)}
                aria-current={n === page ? 'page' : undefined}
                aria-label={`Página ${n}`}
                className={`${ITEM} ${n === page ? 'border-navy-900 bg-navy-900 text-white hover:text-white' : NEUTRO}`}
              >
                {n}
              </Link>
            </li>
          ),
        )}
      </ul>
      <span className="flex flex-1 justify-end">
        {page < totalPages && (
          <Link href={hrefFor(page + 1)} rel="next" className={`${ITEM} ${NEUTRO}`}>
            Próxima
          </Link>
        )}
      </span>
    </nav>
  )
}
