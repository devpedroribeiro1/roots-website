---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

## Scope & mode

Surface: Home (`app/page.tsx`). Mode: Persuade. Visual world is DESIGN.md, fixed; this brief is composition only.

Audience / job: dono de negócio cético que já investiu em marketing sem clareza de retorno (ver PRODUCT.md). Chega pela primeira vez; precisa se reconhecer no problema rápido e confiar o suficiente pra chamar no WhatsApp.

Proof/content available: faixa de logos de clientes reais (sem detalhe por cliente ainda — ver nota em Evidence on Hand do PRODUCT.md), 3 pontos de diagnóstico, Método ROOTS (componente interativo já construído), 5 serviços, carrossel de clientes, como funciona, FAQ.

Constraint confirmada pelo usuário: a faixa de marcas (`BrandStrip`) continua logo após o Hero — não desce na ordem.

## Direction contract

THESIS: o visitante se reconhece no problema antes de rolar quase nada — o Hero não é um cartaz de slogan, é a porta de entrada mais curta possível pro diagnóstico de dor. Recusa o padrão incumbente de hero-slogan-longo seguido de seção de dor three-scrolls depois.

OWN-WORLD: navy sólido no Hero (campo de tinta, não só texto — Ink-Field Rule), título em serifa display, CTA lime pill único. Faixa de marcas em cinza discreto logo abaixo, sem quebrar o navy do Hero. Diagnóstico em papel/branco com cards planos (Flat-By-Default), heading carregando o próprio peso (No-Kicker Rule).

STORY: visitante lê o título, entende a promessa, desce um scroll curto, vê marcas reconhecíveis (prova rápida e silenciosa), desce mais um scroll curto e já está nos 3 pontos de dor — "é disso que eu reclamo". Só depois disso o Método ROOTS entra pra mostrar que existe estrutura por trás, não achismo.

FIRST VIEWPORT: Hero compacto (reduzir padding vertical do atual `py-section` para algo mais perto de `py-section-tight`), título + subtítulo + 2 CTAs, sem elemento decorativo extra. A faixa de marcas some do fold inicial mas fica a uma rolagem curta, não dois.

FORM: direção "Diagnóstico primeiro" (minha lista própria, posição #1 de 7), seed key 352a58b5. Challenger considerado (Rietveld sliding planes) não se aplica aqui — decisão do usuário descartou a mecânica de comparação antes/depois que o traria; nenhuma disciplina de catálogo foi incorporada nesta rodada.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
