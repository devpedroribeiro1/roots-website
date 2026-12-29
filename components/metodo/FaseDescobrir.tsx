import { Section } from '@/components/ui/Section'
import { getMetodoRoots, getOMetodo } from '@/lib/content'
import { AnaliseLetra } from './AnaliseLetra'
import { TrilhaRoots } from './TrilhaRoots'

/** Fase 1 (Inventio): as cinco análises do ROOTS, com a trilha de letras ao lado. */
export function FaseDescobrir() {
  const { descobrir: d } = getOMetodo()
  const etapas = getMetodoRoots()

  return (
    <Section tone="navy" id="descobrir" labelledBy="descobrir-h2">
      <h2 id="descobrir-h2" className="text-balance text-3xl md:text-5xl">
        {d.titulo}
      </h2>
      <p className="mt-5 max-w-narrow text-lg text-navy-200 md:text-xl">{d.texto}</p>
      <div className="mt-9 md:mt-10 md:grid md:grid-cols-12 md:gap-6">
        <div className="md:col-span-2">
          <TrilhaRoots letras={etapas.map((e) => e.letra)} alvos={d.letras.map((l) => l.id)} />
        </div>
        <ol className="m-0 list-none p-0 md:col-span-10">
          {etapas.map((etapa, i) => {
            const analise = d.letras[i]
            return (
              analise && (
                <AnaliseLetra key={analise.id} analise={analise} etapa={etapa} rotuloResultado={d.resultadoRotulo} />
              )
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
