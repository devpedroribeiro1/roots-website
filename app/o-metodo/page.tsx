import type { Metadata } from 'next'
import { DiaADia } from '@/components/metodo/DiaADia'
import { FaseDescobrir } from '@/components/metodo/FaseDescobrir'
import { FaseExpressar } from '@/components/metodo/FaseExpressar'
import { FaseOrganizar } from '@/components/metodo/FaseOrganizar'
import { MetodoAbertura } from '@/components/metodo/MetodoAbertura'
import { PorQueRaiz } from '@/components/metodo/PorQueRaiz'
import { QuemExecuta } from '@/components/metodo/QuemExecuta'
import { ClosingCta } from '@/components/ui/ClosingCta'
import { getOMetodo, getPaginaMeta } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const meta = getPaginaMeta().oMetodo
  return buildMetadata({ title: meta.titulo, description: meta.descricao, path: '/o-metodo' })
}

export default function OMetodoPage() {
  const { fechamento } = getOMetodo()
  return (
    <>
      <MetodoAbertura />
      <PorQueRaiz />
      <FaseDescobrir />
      <FaseOrganizar />
      <FaseExpressar />
      <DiaADia />
      <QuemExecuta />
      <ClosingCta origem="o-metodo" titulo={fechamento.titulo} texto={fechamento.texto} cta={fechamento.cta} />
    </>
  )
}
