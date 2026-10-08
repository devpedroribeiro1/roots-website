# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Donos de negócio e profissionais liberais em todo o Brasil — clínicas, academias, escolas, restaurantes e prestadores de serviço — que já investem ou já investiram em marketing digital sem clareza sobre o retorno. Chegam ao site buscando entender se a Roots resolve esse problema, com a intenção de iniciar uma conversa (não preencher formulário).

## Product Purpose

Vitrine da agência Roots Marketing Digital: comunica quem é, o que faz, para quem já trabalhou e como pensa, com o objetivo de levar o visitante a chamar no WhatsApp. Toda página termina em convite para conversa; não há formulário de contato nem preço publicado.

## Positioning

O diferencial é o Método ROOTS estruturado — um processo com nome e etapas definidas, não "achismo" genérico de agência. As etapas confirmadas do acrônimo ROOTS são: Raiz, Origem, Ordem, Território e Sustentação. Resolvido: essa é a única versão do "Método ROOTS" no site (a antiga referência à retórica clássica Inventio/Dispositio/Elocutio foi retirada do código por ser uma estrutura incompatível sob o mesmo nome).

## Operating Context

- Site institucional sem área logada, sem carrinho, sem formulário.
- Contato acontece via WhatsApp (número e mensagem padrão já configurados em `lib/config.ts`).
- Conteúdo factual vive em `content/*.ts`; marcado com `// PENDENTE` onde o dado real ainda não existe (ex.: número de clientes atendidos, anos de atuação, volume investido em mídia). Não inventar esses números.
- Blog com listagem + artigo individual.
- Páginas legais (política de privacidade, termos de uso).

## Capabilities and Constraints

- Stack existente: Next.js (App Router) + Tailwind mapeado 1:1 a tokens CSS (`styles/tokens/*.css`); não é greenfield.
- Rodapé não deve exibir CNPJ, razão social, endereço nem horário de atendimento (removido a pedido do usuário).
- "Sobre o José" (antiga seção "Quem faz"): José Ribeiro é o fundador e acompanha de perto cada conta, do planejamento à execução — mas a Roots não é operação solo; o texto não deve implicar que é só ele, e o site não deve apresentar uma "equipe" (sem seção de time/fotos de colaboradores).

## Brand Commitments

Marca já estabelecida e fixa para este repensar: paleta navy + lime, lockup "ROOTS" atual, e a separação de famílias tipográficas display/heading/body/ui já definida nos tokens. O repensar visual deve acontecer dentro dessa identidade, não substituí-la.

## Evidence on Hand

- Conteúdo real de serviços, clientes, FAQ e método em `content/*.ts` — usar como está, não inventar substitutos.
- Logos de clientes reais em `public/logos/clientes/` (New School, Dra. Ana Acácia, CELD, The Box, Schell Refrigeração, Templare, Rousel Cesconetto, Bar Resenha).
- Assets de marca em `public/brand/` (PNG e WebP, incluindo versões no-bg).
- Ausências conhecidas, não preencher com dado inventado: número de clientes atendidos, anos de atuação, volume investido em mídia, URL do Google Meu Negócio.

## Product Principles

- Linguagem direta, segura e próxima — sem jargão de agência, sem promessa exagerada, números reais no lugar de adjetivos.
- Sem preço publicado no site.
- Toda página converge para o convite de conversa no WhatsApp.
- Não mostrar equipe nem fabricar prova social (depoimentos, números) que não exista em `content/*.ts`.
