---
name: Roots Marketing Digital
description: Painel de controle editorial — navy sério, lime raro, estrutura antes de estética.
colors:
  lime-500: "#D8FC9C"
  lime-600: "#C6F27C"
  lime-700: "#AEE055"
  lime-300: "#E6FDC2"
  lime-100: "#F3FEE4"
  navy-900: "#121830"
  navy-800: "#1B2244"
  navy-700: "#28315C"
  navy-600: "#3A4478"
  navy-400: "#6B74A0"
  navy-200: "#B3B9CF"
  white: "#FFFFFF"
  paper: "#FAFAF7"
  gray-100: "#F1F1EE"
  gray-200: "#E3E3DE"
  gray-300: "#CBCBC4"
  gray-500: "#8A8A82"
  gray-700: "#4A4A45"
  black: "#0A0D1A"
  success-500: "#2E7D52"
  warning-500: "#B8860B"
  danger-500: "#B3402F"
  info-500: "#2B5B9E"
typography:
  display:
    fontFamily: "var(--font-baskerville), Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.25rem, 5vw, 5rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "var(--font-baskerville), Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.375rem, 3vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "var(--font-montserrat), 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  ui:
    fontFamily: "var(--font-montserrat), 'Helvetica Neue', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "20px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "40px"
  "8": "48px"
  "9": "64px"
  "10": "80px"
  "11": "96px"
  "12": "128px"
components:
  button-primary:
    backgroundColor: "{colors.lime-500}"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.lime-600}"
  button-inverse:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
  button-inverse-hover:
    backgroundColor: "{colors.navy-700}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Roots Marketing Digital

## Overview

**Creative North Star: "O Painel de Controle Editorial"**

O site se comporta como o painel de controle de uma redação séria: navy como tinta de autoridade cobrindo campos inteiros (não só texto), papel/branco como a superfície de leitura, e lime reservado para o que está "ligado" — um botão de ação, um estado ativo, um indicador. Nada de gradiente, vidro ou sombra decorativa; a confiança vem da clareza da hierarquia e da disciplina da cor, não de efeito visual.

A linguagem geral é séria, direta e sem glória: zero jargão de agência de growth, zero promessa inflada visualmente (sem confete, sem ícone bonitinho fazendo o trabalho do conteúdo). Anti-referência explícita: qualquer coisa que pareça "landing page de growth hacker" — gradiente roxo-rosa, blur de vidro, emoji como ícone.

**Key Characteristics:**
- Navy cobre regiões inteiras (hero, footer, painéis de destaque), não é só cor de texto.
- Lime aparece em menos de 10% de qualquer tela: botão primário, estado ativo, uma borda/indicador fino. Nunca uma seção inteira.
- Superfícies são planas em repouso; sombra só responde a hover/foco/estado.
- Serifa (display/heading) para ideias e títulos; sans (body/ui) para prova e leitura corrida.

## Colors

Paleta de duas cores com papel neutro entre elas — sem terceira cor de acento.

### Primary
- **Lime aceso** (`#D8FC9C`): o único acento do sistema. Botão primário, estado ativo de um controle, foco de destaque. **The Rare Lime Rule.** Lime nunca preenche uma seção inteira nem um card completo; ele marca um ponto — uma borda fina, uma letra, um botão — nunca um fundo extenso.

### Neutral
- **Navy tinta** (`#121830`): texto de título, fundo de seções invertidas (hero, footer), bordas fortes.
- **Navy corpo** (`#1B2244`): cor do texto de parágrafo em superfícies claras.
- **Navy musgo** (`#6B74A0`): texto secundário/muted.
- **Navy neblina** (`#B3B9CF`): texto secundário sobre fundo navy.
- **Papel** (`#FAFAF7`): fundo padrão de página.
- **Branco** (`#FFFFFF`): fundo de card, header.
- **Cinza-claro** (`#F1F1EE` / `#E3E3DE`): fundo sunken, bordas sutis.

### Named Rules
**The Ink-Field Rule.** Navy nunca é só cor de texto — ele também é a cor de fundo de seções de autoridade (hero, fechamento, rodapé). Um navy usado só como texto sobre papel infinito é o sistema pela metade.

## Typography

**Display/Heading Font:** Baskerville (serifa, via `next/font`), com fallback Georgia/Times New Roman.
**Body/UI Font:** Montserrat (sans), com fallback Helvetica Neue/Arial.

**Character:** a serifa carrega a voz editorial — títulos como se fossem a manchete de um relatório sério. O sans faz o trabalho de leitura e interface: corpo de texto, botões, labels. A dupla nunca se mistura dentro do mesmo bloco de texto.

### Hierarchy
- **Display** (regular 400, `clamp(2.25rem, 5vw, 5rem)`, leading 1.1): título de abertura (hero).
- **Heading** (regular 400, `clamp(1.375rem, 3vw, 2.25rem)`, leading 1.1): títulos de seção (h2/h3).
- **Body** (regular 400, 16px, leading 1.7): parágrafo corrido, medida confortável de leitura.
- **UI** (semibold 600, 14px, tracking 0.08em): texto de botão, navegação, labels funcionais.

### Named Rules
**The No-Kicker Rule.** Nenhum rótulo pequeno e tracked (eyebrow/kicker) acima de um heading para nomear a seção. O heading carrega o próprio peso; quando o nome da coisa precisa aparecer (ex.: "Método ROOTS"), ele vira uma frase de apoio em corpo normal, nunca um rótulo decorativo acima do título.

## Layout

Container máximo de 1200px, variante estreita de leitura em 760px, gutter lateral fixo de 24px. Seções respiram em 96px de padding vertical (64px nas variantes "tight", como a faixa de marcas). Escala de espaçamento em passos de 4px a 128px — nada fora da escala.

Grades preferem `flex` com itens que encolhem/crescem dentro de um teto (`max-width` por item) a `grid` de colunas fixas, para que a composição se adapte ao invés de quebrar em larguras intermediárias (ver o seletor do Método ROOTS, que nunca quebra linha).

## Elevation & Depth

**The Flat-By-Default Rule.** Superfícies descansam planas. Sombra aparece só como resposta a um estado (hover, foco, elevação de um elemento ativo) — nunca como decoração de repouso em um card parado.

### Shadow Vocabulary
- **xs** (`0 1px 2px rgba(18,24,48,.06)`): hairline quase imperceptível, uso raríssimo.
- **sm** (`0 2px 6px rgba(18,24,48,.08)`): elevação sutil de card em hover.
- **md** (`0 8px 24px rgba(18,24,48,.10)`): elevação de card em foco/destaque.
- **lg** (`0 20px 48px rgba(18,24,48,.14)`): elevação de elemento flutuante (ex.: botão de WhatsApp fixo).
- **inset-hair** (`inset 0 -1px 0 rgba(18,24,48,.08)`): linha divisória do header fixo.
- **accent** (`0 10px 30px rgba(174,224,85,.35)`): glow de lime, reservado ao CTA primário em destaque.

## Shapes

Botões em pill (raio 999px) — a única forma totalmente arredondada do sistema, o que torna o botão imediatamente reconhecível como ação. Cards em raio grande (12px), inputs em raio médio (8px), mídia/imagem em raio extra (20px). Sem bordas decorativas coloridas em lateral de card ou callout.

## Components

### Buttons
- **Shape:** pill (999px), padding horizontal generoso, texto uppercase tracked (UI font).
- **Primary:** fundo lime, texto navy — reservado para a ação mais importante da tela (CTA de WhatsApp).
- **Inverse:** fundo navy, texto branco — usado sobre papel quando o primary já foi usado por perto.
- **Outline / Outline-inverse / Ghost:** borda ou fundo transparente, para ações secundárias.
- **Hover/Focus:** mudança de tom sólida (nunca gradiente), anel de foco visível (`--focus-ring`, navy-600; lime-500 sobre fundo navy).

### Cards
- **Corner Style:** 12px.
- **Background:** branco sobre papel, ou navy-700 de borda sobre navy-900 (variante invertida).
- **Shadow Strategy:** plano em repouso (ver Elevation).
- **Border:** 1px sutil (`border-subtle`) em repouso.
- **Internal Padding:** 24-32px.

### Seletor de etapas (Método ROOTS)
Componente assinatura: uma `tablist` horizontal de cards quadrados (um por letra), sempre em linha única — nunca quebra para coluna — encolhendo com teto de 144px por item. O card ativo inverte para navy sólido com a letra em lime e um indicador lime fino (3px) na borda inferior; um painel abaixo troca de conteúdo com uma entrada suave. **The One Active Rule.** Só um card é navy-sólido por vez; os outros ficam em contorno neutro — o estado ativo nunca se confunde com decoração.

### Navigation
Header fixo, fundo branco sólido (sem blur/transparência), logo à esquerda, links em UI font, item ativo sublinhado. Menu mobile expande como painel abaixo do header, mesmo fundo.

## Do's and Don'ts

### Do:
- **Do** usar lime como ponto, nunca como campo — botão, indicador, borda fina.
- **Do** manter navy como fundo de seções de autoridade (hero, fechamento, footer), não só como cor de texto.
- **Do** deixar o heading nomear a seção sozinho; quando o nome do método/produto precisa aparecer, vira frase de apoio em corpo normal.
- **Do** manter sombra como resposta a estado, não como decoração de repouso.

### Don't:
- **Don't** usar gradiente em texto ou fundo.
- **Don't** usar glass/blur como decoração (o header já foi corrigido para branco sólido sem blur).
- **Don't** usar eyebrow/kicker tracked acima de heading.
- **Don't** usar números de seção (01/02/03) como estrutura decorativa.
- **Don't** preencher um card inteiro de lime — o acento é sempre pontual.
