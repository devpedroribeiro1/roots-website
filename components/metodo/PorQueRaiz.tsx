import { Section } from '@/components/ui/Section'
import { getOMetodo } from '@/lib/content'

/** Por que não começar pelo anúncio, e de onde vem o método. */
export function PorQueRaiz() {
  const { porQue } = getOMetodo()
  return (
    <Section divider labelledBy="por-que-h2">
      <div className="grid gap-6 md:grid-cols-12">
        <h2 id="por-que-h2" className="text-balance text-3xl md:col-span-5 md:text-4xl">
          {porQue.titulo}
        </h2>
        <div className="flex flex-col gap-5 text-lg md:col-span-6 md:col-start-7">
          {porQue.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  )
}
