import Image from 'next/image'
import type { Cliente } from '@/lib/types'

/** Blocos opcionais só existem no DOM quando o dado existe: sem espaço vazio. */
export function ClientCard({ cliente }: { cliente: Cliente }) {
  const { nome, logo, segmento, cidade, execucao, resultado, periodo, depoimento } = cliente
  return (
    <article className="mx-auto flex w-full max-w-narrow flex-col gap-5 rounded-card border border-border-subtle bg-surface-card p-6 text-body md:p-8">
      <header className="flex flex-col gap-3">
        <Image src={logo} alt={`Logo ${nome}`} width={200} height={56} className="h-btn-lg w-auto self-start" />
        <div>
          <h3 className="text-2xl">{nome}</h3>
          {(segmento || cidade) && (
            <p className="text-sm text-muted">{[segmento, cidade].filter(Boolean).join(' · ')}</p>
          )}
        </div>
      </header>

      {execucao && (
        <div>
          <p className="eyebrow mb-1">O que a Roots faz</p>
          <p>{execucao}</p>
        </div>
      )}

      {(resultado || periodo) && (
        <div className="rounded-md bg-surface-accent-soft p-4">
          {resultado && (
            <>
              <p className="eyebrow mb-1 !text-navy-700">Resultado</p>
              <p className="font-heading text-xl text-heading">{resultado}</p>
            </>
          )}
          {periodo && <p className={`text-sm text-muted ${resultado ? 'mt-1' : ''}`}>{periodo}</p>}
        </div>
      )}

      {depoimento && (
        <figure className="m-0 border-l-strong border-navy-900 pl-4">
          <blockquote className="m-0 font-heading text-lg text-heading">“{depoimento.texto}”</blockquote>
          <figcaption className="mt-2 text-sm text-muted">
            {depoimento.autor} · {depoimento.cargo}
          </figcaption>
        </figure>
      )}
    </article>
  )
}
