import { Section } from '@/components/ui/Section'
import { getClientes, getHome } from '@/lib/content'
import { ClientsCarousel } from './ClientsCarousel'

export function ClientsSection() {
  const { clientes: textos } = getHome()
  return (
    <Section tone="navy" id="clientes" labelledBy="clientes-titulo">
      <h2 id="clientes-titulo" className="mb-8 text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <ClientsCarousel clientes={getClientes()} />
    </Section>
  )
}
