import { Section } from '@/components/ui/Section'
import { getOMetodo } from '@/lib/content'

/** Fase 3 (Elocutio): o guia de voz e as quatro perguntas de revisão de toda peça. */
export function FaseExpressar() {
  const { expressar: e } = getOMetodo()
  return (
    <Section divider id="expressar" labelledBy="expressar-h2">
      <h2 id="expressar-h2" className="text-balance text-3xl md:text-5xl">
        {e.titulo}
      </h2>
      <div className="mt-6 grid gap-8 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <p className="text-lg">{e.texto}</p>
          <h3 className="mt-7 font-ui text-base font-semibold">{e.definicoesRotulo}</h3>
          <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
            {e.definicoes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h3 className="text-balance text-2xl">{e.revisaoTitulo}</h3>
          <dl className="m-0 mt-5">
            {e.revisao.map((r) => (
              <div key={r.nome} className="border-t border-border-subtle py-4">
                <dt className="text-sm font-semibold text-heading">{r.nome}</dt>
                <dd className="m-0 mt-1 font-heading text-xl leading-snug text-heading">{r.pergunta}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
