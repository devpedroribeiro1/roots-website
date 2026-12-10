import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { getFaq, getHome } from '@/lib/content'

export async function FaqList() {
  const { faq: textos } = getHome()
  const faq = await getFaq()
  if (faq.length === 0) return null
  return (
    <Section divider labelledBy="faq-titulo">
      <h2 id="faq-titulo" className="text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <div className="mt-8 max-w-narrow border-t border-border-subtle">
        {faq.map((item) => (
          <details key={item.pergunta} className="group border-b border-border-subtle">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading text-xl text-heading [&::-webkit-details-marker]:hidden">
              {item.pergunta}
              <span className="transition-transform duration-base group-open:rotate-90 motion-reduce:transition-none">
                <Icon name="arrow-right" />
              </span>
            </summary>
            <p className="pb-5">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
