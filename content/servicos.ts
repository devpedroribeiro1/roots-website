import type { Servico } from '@/lib/types'

export const servicosTitulo = 'O que a Roots executa.'

export const servicos: Servico[] = [
  {
    nome: 'Tráfego pago',
    resumo: 'Campanhas no Meta Ads e Google Ads, públicos e gestão de verba',
    inclui: ['Campanhas no Meta Ads e Google Ads', 'Públicos', 'Gestão de verba'],
  },
  {
    nome: 'Conteúdo e copy',
    resumo: 'Roteiros e textos',
    inclui: ['Roteiros', 'Textos'],
  },
  {
    nome: 'Social media',
    resumo: 'Gestão das redes sociais, calendário de publicações, artes e legendas',
    inclui: ['Gestão das redes sociais', 'Calendário de publicações', 'Artes e legendas'],
  },
  {
    nome: 'Presença no Google',
    resumo: 'Perfil no Google Meu Negócio, avaliações e SEO local',
    inclui: ['Perfil no Google Meu Negócio', 'Avaliações', 'SEO local'],
  },
  {
    nome: 'Sites',
    resumo: 'Sites institucionais e landing pages para campanhas e produtos',
    inclui: ['Sites institucionais', 'Landing pages para campanhas e produtos'],
  },
]

// Ícones (Lucide) por serviço, na mesma ordem de `servicos`
export const servicosIcones = ['megaphone', 'file-text', 'users', 'search', 'target'] as const
