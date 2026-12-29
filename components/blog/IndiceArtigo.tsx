import type { TituloArtigo } from './texto'

function Links({ titulos }: { titulos: TituloArtigo[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {titulos.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`} className="blog-indice-link blog-quebra">
            {t.texto}
          </a>
        </li>
      ))}
    </ol>
  )
}

/** Índice do artigo em telas grandes: acompanha a leitura ao lado do texto. */
export function IndiceLateral({ titulo, titulos }: { titulo: string; titulos: TituloArtigo[] }) {
  return (
    <nav aria-label={titulo} className="blog-indice-lateral hidden lg:block">
      <p className="mb-3 text-sm font-semibold text-heading">{titulo}</p>
      <Links titulos={titulos} />
    </nav>
  )
}

/** O mesmo índice em telas menores: fechado, antes do texto. */
export function IndiceRecolhido({ titulo, titulos }: { titulo: string; titulos: TituloArtigo[] }) {
  return (
    <details className="blog-indice-recolhido mb-7 border-y border-border-subtle lg:hidden">
      <summary className="flex min-h-[48px] cursor-pointer items-center font-semibold text-heading">{titulo}</summary>
      <nav aria-label={titulo} className="pb-4">
        <Links titulos={titulos} />
      </nav>
    </details>
  )
}
