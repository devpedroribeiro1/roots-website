import { getClientes, getDepoimentos, getSites } from '@/lib/content'
import type { Cliente, Depoimento, Site } from '@/lib/types'

/** Tudo o que a página Resultados mostra, buscado em paralelo. */
export async function carregarDados(): Promise<{ clientes: Cliente[]; depoimentos: Depoimento[]; sites: Site[] }> {
  const [clientes, depoimentos, sites] = await Promise.all([getClientes(), getDepoimentos(), getSites()])
  return { clientes, depoimentos, sites }
}
