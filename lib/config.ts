/**
 * Fonte ÚNICA de NAP (nome, endereço, telefone) e do número de WhatsApp.
 * Nenhum desses dados pode aparecer hardcoded em outro lugar do projeto.
 * Valores no formato "[PENDENTE: ...]" ainda precisam ser fornecidos.
 */
export const config = {
  nomeFantasia: 'Roots Marketing Digital',
  razaoSocial: '[PENDENTE: razão social]',
  cnpj: '[PENDENTE: CNPJ]',
  endereco: {
    logradouro: '[PENDENTE: logradouro e número]',
    bairro: '[PENDENTE: bairro]',
    cidade: '[PENDENTE: cidade]',
    estado: '[PENDENTE: UF]',
    cep: '[PENDENTE: CEP]',
    pais: 'BR',
  },
  geo: {
    latitude: '[PENDENTE: latitude]',
    longitude: '[PENDENTE: longitude]',
  },
  telefone: '[PENDENTE: telefone de contato]',
  email: '[PENDENTE: e-mail de contato]',
  horarioAtendimento: '[PENDENTE: horário de atendimento]',
  // Segunda a sexta, por exemplo: usado no JSON-LD (opcional, formato schema.org)
  horarioSchema: null as string | null,
  instagramUrl: '[PENDENTE: URL do Instagram]',
  googleMeuNegocioUrl: '[PENDENTE: URL do Google Meu Negócio]',
  whatsapp: {
    numero: '5548999456421', // +55 48 99945-6421, somente dígitos, com DDI
    numeroExibicao: '+55 48 99945-6421',
    mensagemPadrao:
      'Olá! Vim pelo site da Roots e quero entender como vocês podem ajudar meu negócio.',
  },
} as const

export const PENDING_PREFIX = '[PENDENTE'

export function isPending(value: string | null | undefined): boolean {
  return !value || value.startsWith(PENDING_PREFIX)
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
)
