/**
 * Fonte ÚNICA dos dados de contato e do número de WhatsApp.
 * Nenhum desses dados pode aparecer hardcoded em outro lugar do projeto.
 * Valores no formato "[PENDENTE: ...]" ainda precisam ser fornecidos.
 */
export const config = {
  nomeFantasia: 'Roots Marketing Digital',
  email: 'mdigitalroots@gmail.com',
  instagramUrl: 'https://www.instagram.com/joseribeiro.ads/',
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

// Em produção, sem a variável definida, usa o domínio oficial (nunca localhost).
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === 'production' ? 'https://rootsmarketing.com.br' : 'http://localhost:3000')
).replace(
  /\/$/,
  '',
)
