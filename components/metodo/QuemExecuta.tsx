import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section } from '@/components/ui/Section'
import { getOMetodo } from '@/lib/content'

/** Valores "[PENDENTE: …]" do conteúdo nunca chegam à página. */
const preenchido = (n: { valor: string }) => !n.valor.trim().startsWith('[PENDENTE')

/** Quem responde pelo método. Os números são opcionais: sem eles, nada fica reservado. */
export function QuemExecuta() {
  const { quemFaz: q } = getOMetodo()
  const numeros = q.numeros.filter(preenchido)

  return (
    <Section tone="navy" labelledBy="quem-faz-h2">
      <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-6">
        <div className="min-w-0 md:col-span-7">
          <h2 id="quem-faz-h2" className="text-balance text-3xl md:text-4xl lg:text-5xl">
            {q.titulo}
          </h2>
          <div className="mt-6 max-w-[32rem] text-lg text-navy-200">
            <p>{q.texto}</p>
            <p className="mt-3">{q.atuacao}</p>
          </div>
          <div className="mt-7">
            <ButtonLink href="/resultados" variant="outline-inverse" iconRight="arrow-right">
              {q.link}
            </ButtonLink>
          </div>
        </div>
        {/* o arquivo tem 640px: a largura máxima evita ampliar a foto */}
        <div className="relative aspect-[4/5] w-full max-w-[24rem] overflow-hidden rounded-media md:col-span-4 md:col-start-9">
          <Image
            src={q.foto.src}
            alt={q.foto.alt}
            fill
            sizes="(min-width: 768px) 33vw, 384px"
            quality={90}
            className="object-cover"
          />
        </div>
      </div>

      {numeros.length > 0 && (
        <dl className="m-0 mt-9 flex flex-wrap gap-x-9 gap-y-6 border-t border-navy-700 pt-6">
          {numeros.map((n) => (
            <div key={n.rotulo}>
              <dt className="text-sm text-navy-200">{n.rotulo}</dt>
              <dd className="m-0 mt-1 font-heading text-3xl text-on-inverse">{n.valor}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  )
}
