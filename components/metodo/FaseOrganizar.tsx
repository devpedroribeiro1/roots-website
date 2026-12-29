import { Section } from '@/components/ui/Section'
import { getOMetodo } from '@/lib/content'

/**
 * Fase 2 (Dispositio): as respostas do ROOTS se encaixam numa única frase, a
 * declaração de posicionamento. Cada lacuna mostra a letra de onde vem.
 */
export function FaseOrganizar() {
  const { organizar: o } = getOMetodo()
  return (
    <Section id="organizar" labelledBy="organizar-h2">
      <h2 id="organizar-h2" className="text-balance text-3xl md:text-5xl">
        {o.titulo}
      </h2>
      <p className="mt-5 max-w-narrow text-lg">{o.texto}</p>

      <p className="metodo-declaracao mt-9 max-w-[64rem] font-heading text-heading md:mt-10">
        {o.declaracao.map((t) => (
          <span key={t.letra}>
            {t.antes}{' '}
            <span className="metodo-lacuna">
              <span className="metodo-lacuna-par">
                <span className="metodo-grifo">{t.lacuna}</span>
                <span className="metodo-lacuna-letra">
                  <span className="sr-only"> (</span>
                  {t.letra}
                  <span className="sr-only">)</span>
                </span>
              </span>
              {t.depois}
            </span>{' '}
          </span>
        ))}
      </p>
      <p className="mt-5 max-w-narrow">{o.nota}</p>

      <h3 className="mt-9 font-ui text-base font-semibold md:mt-10">{o.definicoesRotulo}</h3>
      <ul className="m-0 mt-4 grid list-none gap-0 p-0 font-heading text-xl leading-snug text-heading sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
        {o.definicoes.map((item) => (
          <li key={item} className="text-balance border-t border-navy-900 py-4">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}
