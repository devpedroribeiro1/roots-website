import Link from 'next/link'

const hrefFor = (n: number) => (n === 1 ? '/blog' : `/blog/pagina/${n}`)

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const item =
    'inline-flex h-btn-md min-w-btn-md items-center justify-center rounded-pill border px-4 text-sm font-semibold no-underline'
  return (
    <nav aria-label="Paginação do blog" className="mt-8">
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
        {page > 1 && (
          <li>
            <Link href={hrefFor(page - 1)} className={`${item} border-border-subtle text-navy-900 hover:bg-gray-100`} rel="prev">
              Anterior
            </Link>
          </li>
        )}
        {pages.map((n) => (
          <li key={n}>
            <Link
              href={hrefFor(n)}
              aria-current={n === page ? 'page' : undefined}
              aria-label={`Página ${n}`}
              className={`${item} ${
                n === page
                  ? 'border-navy-900 bg-navy-900 text-white hover:text-white'
                  : 'border-border-subtle text-navy-900 hover:bg-gray-100'
              }`}
            >
              {n}
            </Link>
          </li>
        ))}
        {page < totalPages && (
          <li>
            <Link href={hrefFor(page + 1)} className={`${item} border-border-subtle text-navy-900 hover:bg-gray-100`} rel="next">
              Próxima
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}
