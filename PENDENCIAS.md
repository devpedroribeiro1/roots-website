# Pendências para colocar o site no ar

Só desenvolvimento e conteúdo. Infra (deploy, hospedagem, domínio) fora desta lista.

## 1. Conteúdo que falta (hoje aparece como `[PENDENTE: ...]`)

### Dados da empresa — `lib/config.ts`

- [x] Telefone de contato (aparece no rodapé)
  - [ ] +55 48 9945-6421 via whatsapp
- [x] E-mail de contato (aparece no rodapé)
  - [ ] mdigitalroots@gmail.com
- [x] URL do Instagram
  - [ ] https://www.instagram.com/joseribeiro.ads/
- [x] URL do Google Meu Negócio
  - [ ] nao vamos colocar
- [x] Razão social, CNPJ, endereço, horário, latitude/longitude — não aparecem mais no rodapé, mas alimentam o JSON-LD (SEO). Preencher ou remover do código.
  - [ ] Remover

### Clientes — `content/clientes.ts`

- [ ] Logos reais em SVG (os atuais são placeholders com o nome escrito)
- [ ] Segmento e cidade de cada cliente
- [ ] O que a Roots executa para cada cliente
- [ ] Resultado, período e depoimento (opcionais, só quando existirem)
- [ ] Definir qual cliente é o destaque (primeiro card do carrossel)

### FAQ — `content/faq.ts`

- [ ] Investimento mínimo em mídia
- [ ] Prazo para aparecerem resultados
- [ ] Contrato de fidelidade
- [ ] Atendimento por cidade
- [ ] Como o cliente acompanha os resultados

### Sobre — `content/paginas.ts`

- [ ] Números: clientes atendidos, anos de atuação, volume investido em mídia (ou remover o bloco)
- [ ] Revisar os textos de explicação de cada etapa do Método ROOTS (foram rascunhados, não vieram de você)

### Blog — `content/posts/index.ts`

- [ ] Nenhum artigo cadastrado. Escrever os primeiros posts **ou** esconder o Blog do menu até ter conteúdo.

### Páginas legais — `content/legal/index.ts`

- [ ] Texto da Política de Privacidade (LGPD e cookies)

- [ ] Texto dos Termos de Uso

- [ ] Data de última atualização de cada uma

- Ideal: revisão por responsável jurídico.

## 2. Ajustes de desenvolvimento

- [ ] Repensar o restante do site com a skill Impeccable: Serviços, Sobre e Blog (só a home foi iniciada)
- [ ] Remover o padrão "eyebrow" (rótulo pequeno acima de títulos) onde ainda existe: Serviços, Sobre, card de cliente, card de post, rodapé
- [ ] Garantir que nenhum texto `[PENDENTE: ...]` apareça na tela em produção (esconder o bloco quando o dado não existir)
- [ ] Favicon e ícones do app (não existem hoje)
- [ ] Imagem de compartilhamento (Open Graph) dedicada, 1200×630 — hoje usa o logo quadrado
- [ ] Página 404 personalizada
- [ ] Configurar ESLint (o build não está rodando lint)

## 3. Configuração para produção

- [ ] Definir `NEXT_PUBLIC_SITE_URL` com a URL real (hoje o exemplo é `exemplo.com.br`) — afeta canonical, sitemap e JSON-LD
- [ ] Definir `NEXT_PUBLIC_GTM_ID` (Google Tag Manager) se for usar analytics
- [ ] Conferir se o banner de cookies está bloqueando o GTM até o consentimento

## 4. Verificação final

- [ ] Testar todas as páginas no navegador: desktop, tablet e celular
- [ ] Testar todos os botões de WhatsApp (número e mensagem)
- [ ] Testar o seletor do Método ROOTS (clique e teclado)
- [ ] Rodar Lighthouse: performance, acessibilidade, SEO
- [ ] Conferir links do rodapé e do menu
- [ ] Reavaliar a remoção do link "Ir para o conteúdo" (acessibilidade para teclado/leitor de tela)
