import { Section } from '@/components/ui/Section'
import { getClientes, getHome } from '@/lib/content'
import { ClientsCarousel } from './ClientsCarousel'

export async function ClientsSection() {
  const { clientes: textos } = getHome()
  const clientes = await getClientes()
  if (clientes.length === 0) return null
  return (
    <Section tone="navy" id="clientes" labelledBy="clientes-titulo">
      <h2 id="clientes-titulo" className="mb-8 text-3xl md:text-4xl">
        {textos.titulo}
      </h2>
      <ClientsCarousel clientes={clientes} />
    </Section>
  )
}
