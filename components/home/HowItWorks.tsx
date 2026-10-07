import { Section } from '@/components/ui/Section'
import { getHome } from '@/lib/content'

export function HowItWorks() {
  const { comoFunciona } = getHome()
  return (
    <Section labelledBy="como-funciona-titulo">
      <h2 id="como-funciona-titulo" className="text-3xl md:text-4xl">
        {comoFunciona.titulo}
      </h2>
      <ol className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-4">
        {comoFunciona.passos.map((passo, i) => (
          <li key={passo} className="border-t-strong border-navy-900 pt-4">
            <span className="font-display text-3xl text-heading">{i + 1}</span>
            <p className="mt-2">{passo}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
