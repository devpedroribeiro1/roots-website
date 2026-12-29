import { Section } from '@/components/ui/Section'
import { getOMetodo } from '@/lib/content'

/** Como é a parceria no dia a dia: os dois compromissos da Roots com o cliente. */
export function DiaADia() {
  const { diaADia: d } = getOMetodo()
  return (
    <Section divider labelledBy="dia-a-dia-h2">
      <h2 id="dia-a-dia-h2" className="text-balance text-3xl md:text-4xl">
        {d.titulo}
      </h2>
      <ul className="m-0 mt-7 grid list-none gap-7 p-0 md:mt-8 md:grid-cols-2 md:gap-6">
        {d.compromissos.map((c) => (
          <li key={c.nome}>
            <h3 className="text-2xl">{c.nome}</h3>
            <p className="mt-3 max-w-[32rem] text-lg">{c.texto}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
