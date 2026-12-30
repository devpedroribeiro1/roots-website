import type { Metadata } from 'next'
import { DepoimentoDestaque, MuralDepoimentos } from '@/components/depoimentos/Depoimentos'
import { Casos } from '@/components/resultados/Casos'
import { ListaClientes } from '@/components/resultados/ListaClientes'
import { ResultadosAbertura } from '@/components/resultados/ResultadosAbertura'
import { SitesEntregues } from '@/components/resultados/SitesEntregues'
import { carregarDados } from '@/components/resultados/dados'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { Section } from '@/components/ui/Section'
import { getPaginaMeta, getResultadosTextos } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const meta = getPaginaMeta().resultados
  const { clientes, depoimentos, sites } = await carregarDados()
  const temProva = clientes.some((c) => c.resultado?.trim()) || depoimentos.length > 0 || sites.length > 0
  return buildMetadata({
    title: meta.titulo,
    description: temProva ? meta.descricao : meta.descricaoSoClientes,
    path: '/resultados',
  })
}

/** O banco de provas da Roots: cada seção só aparece quando há conteúdo real para ela. */
export default async function ResultadosPage() {
  const { provas, indice, depoimentos, fechamento } = getResultadosTextos()
  const { clientes, depoimentos: comDepoimento, sites } = await carregarDados()

  const casos = clientes.filter((c) => c.resultado?.trim())
  // o depoimento de um cliente com resultado vai para junto do número e sai do mural
  const slugsDosCasos = new Set(casos.map((c) => c.slug))
  const citacoes = new Map(comDepoimento.filter((d) => d.cliente).map((d) => [d.cliente!.slug, d]))
  const [destaque, ...mural] = comDepoimento.filter((d) => !(d.cliente && slugsDosCasos.has(d.cliente.slug)))
  const temProva = casos.length > 0 || comDepoimento.length > 0 || sites.length > 0

  return (
    <>
      <ResultadosAbertura
        provas={[
          ...(casos.length > 0 ? [provas.casos] : []),
          ...(comDepoimento.length > 0 ? [provas.depoimentos] : []),
          ...(sites.length > 0 ? [provas.sites] : []),
        ]}
        temClientes={clientes.length > 0}
        indice={[
          ...(casos.length > 0 ? [{ ancora: 'casos', rotulo: indice.casos }] : []),
          ...(destaque ? [{ ancora: 'depoimentos', rotulo: indice.depoimentos }] : []),
          ...(sites.length > 0 ? [{ ancora: 'sites', rotulo: indice.sites }] : []),
          ...(clientes.length > 0 ? [{ ancora: 'clientes', rotulo: indice.clientes }] : []),
        ]}
      />

      {casos.length > 0 && (
        <Casos clientes={casos} citacoes={citacoes} />
      )}

      {destaque && (
        <Section tone="navy" id="depoimentos" labelledBy="depoimentos-h2">
          <h2 id="depoimentos-h2" className="text-balance text-3xl md:text-5xl">
            {depoimentos.titulo}
          </h2>
          <div className="mt-9 md:mt-10">
            <DepoimentoDestaque depoimento={destaque} />
          </div>
          {mural.length > 0 && (
            <div className="mt-10 md:mt-11">
              <MuralDepoimentos depoimentos={mural} />
            </div>
          )}
        </Section>
      )}

      {sites.length > 0 && <SitesEntregues sites={sites} />}

      {clientes.length > 0 && <ListaClientes clientes={clientes} tom={destaque ? 'paper' : 'navy'} comTitulo={temProva} />}

      <ClosingCta origem="resultados" titulo={fechamento.titulo} texto={fechamento.texto} cta={fechamento.cta} />
    </>
  )
}
