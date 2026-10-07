import { Section } from '@/components/ui/Section'
import { getHome } from '@/lib/content'

export function Diagnostic() {
  const { diagnostico } = getHome()
  return (
    <Section labelledBy="diagnostico-titulo">
      <h2 id="diagnostico-titulo" className="max-w-narrow text-3xl md:text-4xl">
        {diagnostico.titulo}
      </h2>
      <ul className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
        {diagnostico.itens.map((item) => (
          <li
            key={item}
            className="rounded-card border border-border-subtle bg-surface-card p-6 text-lg text-heading"
          >
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}
