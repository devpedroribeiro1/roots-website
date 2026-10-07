# Roots Marketing Digital — Design System

Sistema de design da **Roots Marketing Digital**, agência brasileira de marketing digital (tráfego pago, SEO, social media e branding). O nome define a marca: raiz, base, crescimento que se sustenta. A identidade é curta e contrastada — verde-limão e navy, serifa nos títulos, sans nos textos.

## Fontes recebidas

| Fonte | Conteúdo |
| --- | --- |
| `uploads/logos/` (9.png, 10.png, 11.png) | Três colorways do lockup "ROOTS / MARKETING DIGITAL", 1080×1080 PNG |
| Briefing em chat | Tipografia: Libre Baskerville + Montserrat. Cores: verde-limão `#D8FC9C` e navy `#121830`. Espaçamento e bordas: padrões comuns de design. |

O sistema foi construído a partir dos logos e do briefing de cor e tipografia. As regras abaixo são a definição oficial da marca: use-as como fonte de verdade em site, propostas, apresentações e produtos.

## Índice

| Caminho | O que é |
| --- | --- |
| `styles.css` | Ponto de entrada único (só `@import`s). É o arquivo que projetos consumidores linkam. |
| `tokens/` | `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `radii.css`, `elevation.css`, `motion.css`, `base.css` |
| `assets/` | `logo-navy-on-white.png`, `logo-navy-on-lime.png`, `logo-lime-on-navy.png` |
| `components/` | Primitivos React (abaixo) |
| `thumbnail.html` | Tile da marca usado na listagem de design systems |
| `guidelines/` | Cards de especificação: Colors, Type, Spacing, Effects (raios, sombras, movimento) e Brand |
| `SKILL.md` | Empacotamento como Agent Skill |

### Components

**core/** — `Button`, `IconButton`, `Card`, `Badge`, `Tag`, `Icon`, `Logo` **forms/** — `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch` **navigation/** — `Tabs` **feedback/** — `Dialog`, `Toast`, `Tooltip`

**Adições intencionais:** `Icon` (wrapper do Lucide, para que todo glifo venha de uma única origem) e `Logo` (evita que o lockup seja aplicado na colorway errada).

---

## Content fundamentals

O idioma é **português do Brasil**. As diretrizes abaixo derivam do posicionamento da marca — agência de resultado, tom adulto, nada de hype — e valem para qualquer superfície.

**Pessoa e tratamento.** "Você" para o cliente, "a gente"/"nós" para a agência. Nunca "nossos clientes" em terceira pessoa quando se pode falar direto: *"Conte o que você precisa"*, não *"Os clientes podem preencher o formulário"*.

**Frases curtas, verbo no presente.** *"Diagnóstico antes de qualquer anúncio."* *"Respondemos em até um dia útil."* Evite futuro vago ("iremos analisar") e gerundismo ("vamos estar enviando").

**Número concreto no lugar de adjetivo.** *"CPA de R$ 34 para R$ 19"* em vez de *"resultados expressivos"*. Toda promessa de resultado vem com recorte de tempo: *"+62% de pedidos em 5 meses"*.

**Caixa.** Títulos e parágrafos em caixa de frase (só a primeira letra maiúscula). **CAIXA ALTA apenas em elementos de UI**: botões, eyebrows, labels de campo, badges e abas — sempre com tracking largo. Nunca caixa alta em frase inteira de conteúdo.

**Sem hype, sem emoji.** Não usamos emoji em nenhuma superfície — nem em social, nem em UI. Também ficam fora: "revolucionário", "disruptivo", "solução completa", "o melhor do mercado", pontos de exclamação em série. Um ponto de exclamação por página, no máximo, e de preferência nenhum.

**Honestidade sobre limite.** Quando algo não existe, diga: *"Nenhum case nessa frente ainda."* Estados vazios não inventam animação nem desculpa.

**CTA.** Verbo + objeto, 1 a 3 palavras: "Pedir proposta", "Falar com a gente", "Ver cases", "Enviar briefing". Nunca "Saiba mais", "Clique aqui", "Comece agora".

**Erros e confirmações.** Diretos, sem culpar o usuário: *"Informe um e-mail válido"*, *"Briefing enviado"*, *"Rascunho salvo"*.

---

## Visual foundations

### Cor

Duas cores fazem a marca: **verde-limão `#D8FC9C` (lime-500)** e **navy `#121830` (navy-900)**. Contraste entre elas: 13.9:1 — o par funciona em qualquer direção. A regra é simples: **lime e navy sempre um sobre o outro**, nunca ambos flutuando sobre cinza. O restante da paleta é serviço: `paper #FAFAF7` como fundo padrão, branco para cartões, cinzas quentes (`gray-*`, levemente oliva) para bordas e texto secundário, e navys intermediários para texto de apoio.

Cores semânticas (`success/warning/danger/info`) são **dessaturadas de propósito** para não competir com o lime — verde-escuro `#2E7D52`, mostarda `#B8860B`, terracota `#B3402F`, azul `#2B5B9E`. Lime nunca significa "sucesso"; lime significa "Roots".

Proporção alvo por tela: \~80% neutro, \~15% navy, \~5% lime. O lime aparece em no máximo **uma faixa e um botão primário por página**.

### Superfícies e fundos

Três fundos possíveis, nada além: **papel** (padrão), **navy** (hero, rodapé, blocos de prova), **lime** (faixa de número, faixa de CTA). Sem gradiente. Sem textura, padrão repetido ou ilustração desenhada à mão. Sem imagem full-bleed no material atual — quando houver foto, ela entra em bloco com `--radius-media` (20px), nunca sangrando atrás de texto. Fotografia da marca deve ser **natural e quente**, luz de dia, sem filtro azulado e sem grão pesado; se precisar de texto sobre foto, use uma camada sólida navy (não um gradiente de proteção).

### Tipografia

**Libre Baskerville** (serifa) para display e todos os títulos — peso 400, `line-height` 1.1–1.25, `letter-spacing` −0.01 a −0.02em nos tamanhos grandes. **Montserrat** para corpo, UI e microtexto — 400 no corpo (1.7 de entrelinha), 600 em labels e botões com tracking 0.08em, 600 em eyebrows com tracking 0.22em e caixa alta. A inversão (sans no título, serifa no corpo) nunca é usada. Escala: 11 / 12 / 14 / 16 / 18 / 22 / 28 / 36 / 48 / 64 / 80.

### Espaçamento e layout

Base 4px, escala 4-8-12-16-24-32-40-48-64-80-96-128. Seções verticais: 96px (64px em blocos densos e mobile). Gutter 24px, container máximo 1200px, coluna de leitura 760px. Cabeçalho é o único elemento fixo: `sticky` no topo, 76px, fundo papel a 88% com blur de 10px e borda inferior de 1px. Rodapé navy, três colunas.

### Bordas, cantos e sombras

Borda padrão **1px** `gray-200`; 2px só quando a borda é o elemento gráfico (contorno de botão outline em navy). Raios: **pílula (999px) em botões, tags e badges**, 12px em cards, 8px em campos, 20px em mídia, 4px em caixas de checkbox. Nada de raio 16px "genérico" — se não é botão nem card, provavelmente é 8px.

Sombras são **azuis, nunca pretas** (`rgba(18,24,48,…)`) e suaves: `xs` 1px para elementos flutuantes mínimos, `md` 8/24px para cards elevados, `lg` 20/48px só para modal e toast. **Card padrão não tem sombra** — tem borda. Sombra é reservada a algo que realmente flutua. Existe `--shadow-accent` (halo lime) para um único destaque por página, no máximo. Sem sombra interna, exceto a hairline `--shadow-inset-hair` usada como sublinhado de aba.

### Movimento

Rápido e discreto. 140ms para cor, 220ms para transform e fade, 420ms só em entrada de seção. Curva padrão `cubic-bezier(.2,.6,.2,1)`. **Hover**: cartões sobem 2px e trocam `md` por `lg`; botões escurecem levemente (lime-500 → lime-600, navy-900 → navy-700); o botão outline inverte para navy sólido; links vão de navy-900 para navy-600. **Press**: `scale(0.98)`, 80ms, sem mudança de cor adicional. Sem bounce, sem spring, sem parallax, sem elemento entrando da lateral. Estados de foco: contorno de 2px navy-600 com 2px de offset, mais `--shadow-focus` nos campos.

### Transparência e blur

Usados em exatamente dois lugares: a barra fixa (papel 88% + blur 10px) e o scrim de modal (navy 62% + blur 4px). Fora disso, cor é sólida. **Texto nunca é aplicado com opacidade** — use `--text-muted` em vez de `opacity: .6`.

### Utilitário

`tokens/base.css` traz os resets (body, títulos, links, seleção, foco) e uma única classe utilitária: `.eyebrow` — Montserrat 600, 12px, caixa alta, tracking 0.22em. Fora dela, estilize por token, não por classe.

### Cards

Fundo branco, borda 1px `gray-200`, raio 12px, padding 16/32/48px (sm/md/lg), sem sombra em repouso. Variantes `soft` (lime-100 com borda lime-300), `accent` (lime-500 sólido) e `inverse` (navy-900). Um card `accent` por seção, no máximo. Card clicável ganha o lift de 2px; card estático não.

---

## Iconography

**Lucide** (`lucide-static@0.454.0`), traço de 2px e cantos arredondados — família geométrica que combina com a Montserrat sem competir com a serifa dos títulos.

O Lucide é o set oficial do sistema. Não misture outras famílias de ícone na mesma tela.

Os ícones são carregados por CDN e aplicados como **máscara CSS**, não como `<img>` — assim herdam `currentColor` e ficam sempre monocromáticos. É por isso que existe o componente `Icon`: nenhuma tela deve embutir SVG solto.

- Tamanhos: 16 (sm, dentro de campo e botão pequeno), 20 (md, padrão), 24 (lg, cartão de serviço), 32 (xl, destaque).
- Cor: herda o texto. Sobre navy, o acento é lime-500; sobre papel, navy-900. Ícone nunca é multicolorido e nunca ganha fundo circular colorido.
- Glifos recorrentes: `arrow-right`, `arrow-up-right`, `check`, `x`, `mail`, `phone`, `map-pin`, `instagram`, `search`, `target`, `megaphone`, `sprout`, `trending-up`, `bar-chart-3`, `calendar`, `file-text`, `users`.
- **Emoji não são usados em nenhuma circunstância.** Caracteres unicode como ícone também não — exceto `·` como separador e aspas tipográficas ("") em citações.
- Ilustração: não existe biblioteca de ilustração na marca. Onde um kit normalmente colocaria uma ilustração, a Roots coloca tipografia grande ou um número.

## Entrega das fontes

**Libre Baskerville** e **Montserrat** são carregadas do Google Fonts em `tokens/fonts.css` — projetos consumidores não precisam hospedar nada. Para builds offline ou com política de CDN restrita, baixe as duas famílias do Google Fonts, coloque os `.woff2` em `assets/fonts/` e troque o `@import` por regras `@font-face` locais; nenhum outro arquivo muda.
