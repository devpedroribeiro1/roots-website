import { getClientes, getSites } from '@/lib/content'
import type { Cliente, Site } from '@/lib/types'

/** Tudo o que a página Resultados mostra, buscado em paralelo. */
export async function carregarDados(): Promise<{ clientes: Cliente[]; sites: Site[] }> {
  const [clientes, sites] = await Promise.all([getClientes(), getSites()])
  return { clientes, sites }
}
