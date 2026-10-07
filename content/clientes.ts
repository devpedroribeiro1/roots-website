import type { Cliente } from '@/lib/types'

/*
 * PENDENTE (todos os clientes): logo em SVG real, segmento, cidade, execução,
 * e, quando existirem, resultado, período e depoimento.
 * PENDENTE: definir qual cliente é `destaque: true` (o de maior reconhecimento).
 * Os SVGs em /public/logos/clientes são placeholders com o nome do cliente.
 */
const pend = (campo: string, nome: string) => `[PENDENTE: ${campo} de ${nome}]`

const nomes: Array<[string, string]> = [
  ['new-school', 'New School'],
  ['dra-ana-acacia', 'Dra. Ana Acácia'],
  ['celd', 'CELD'],
  ['the-box', 'The Box'],
  ['schell-refrigeracao', 'Schell Refrigeração'],
  ['templare', 'Templare'],
  ['rousel-cesconetto', 'Rousel Cesconetto'],
  ['bar-resenha', 'Bar Resenha'],
]

export const clientes: Cliente[] = nomes.map(([slug, nome], i) => ({
  slug,
  nome,
  logo: `/logos/clientes/${slug}.svg`,
  segmento: pend('segmento', nome),
  cidade: pend('cidade', nome),
  execucao: pend('o que a Roots executa', nome),
  destaque: false,
  ordem: i + 1,
}))
