import type { Metadata } from 'next'
import { CamadasArvore } from '@/components/solucoes/CamadasArvore'
import { SolucoesAbertura } from '@/components/solucoes/SolucoesAbertura'
import { SolucoesLista } from '@/components/solucoes/SolucoesLista'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { getPaginaMeta, getSolucoesPagina } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().solucoes
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/solucoes' })
}

export default function SolucoesPage() {
  const { fechamento } = getSolucoesPagina()
  return (
    <>
      <SolucoesAbertura />
      <SolucoesLista />
      <CamadasArvore />
      <ClosingCta origem="solucoes" titulo={fechamento.titulo} texto={fechamento.texto} cta={fechamento.cta} />
    </>
  )
}
