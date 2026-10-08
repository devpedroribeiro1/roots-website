import type { EtapaRoots, Pilares } from '@/lib/types'

export const home = {
  hero: {
    titulo: 'Seu anúncio traz gente. Nós trazemos cliente.',
    subtitulo: 'Marketing digital com princípios, propósito e resultados.',
    ctaPrincipal: 'Falar com a Roots',
    ctaSecundario: 'Ver resultados',
  },
  diagnostico: {
    titulo: 'Se você se reconhece aqui, o problema não é o algoritmo.',
    itens: [
      'Investe em anúncio e não sabe exatamente o que foi convertido em resultado.',
      'Busca seu serviço e encontra o concorrente primeiro.',
      'O mês bom depende de indicação, não de processo.',
    ],
  },
  metodo: {
    titulo: 'Estrutura, não achismo.',
    link: 'Conheça a Roots',
  },
  servicos: { titulo: 'O que a Roots faz.', link: 'Ver todos os serviços' },
  clientes: { titulo: 'Para quem a Roots trabalha.' },
  comoFunciona: {
    titulo: 'Como funciona',
    passos: [
      'Você chama no WhatsApp.',
      'Conversamos sobre o seu negócio e os seus números.',
      'Apresentamos um plano com escopo e investimento.',
      'Colocamos a estratégia no ar e acompanhamos os resultados com você.',
    ],
  },
  faq: { titulo: 'Perguntas frequentes' },
  fechamento: {
    titulo: 'Seu próximo cliente começa com uma conversa.',
    texto:
      'Conte como está seu negócio hoje. Mostramos onde estão as oportunidades e por onde começar, sem compromisso.',
    cta: 'Conversar no WhatsApp',
  },
}

export const metodoRoots: EtapaRoots[] = [
  {
    letra: 'R',
    palavra: 'Raiz',
    explicacao:
      'Antes de qualquer campanha, entendemos o negócio por dentro: o que ele vende, para quem e por que alguém compraria. A raiz é o argumento central que sustenta tudo o que vem depois.',
  },
  {
    letra: 'O',
    palavra: 'Origem',
    explicacao:
      'De onde vêm os clientes hoje — e de onde deveriam vir. Mapeamos concorrência, canais e histórico para não repetir o que já não funciona.',
  },
  {
    letra: 'O',
    palavra: 'Ordem',
    explicacao:
      'Em que sequência e em qual canal a mensagem chega até alguém decidir. Organizamos a jornada: o que aparece primeiro, o que vem depois, e onde cada etapa acontece.',
  },
  {
    letra: 'T',
    palavra: 'Território',
    explicacao:
      'Onde a marca aparece e qual espaço ela ocupa — Google, redes, WhatsApp. Definimos o território de atuação antes de produzir qualquer peça.',
  },
  {
    letra: 'S',
    palavra: 'Sustentação',
    explicacao:
      'Colocar a estratégia no ar é só o começo. Acompanhamos os números, ajustamos o que não performa e sustentamos o resultado mês a mês.',
  },
]

export const sobre = {
  titulo: 'A Roots',
  descricao:
    'Agência de marketing digital com atuação em todo o Brasil. Marketing digital com princípios, propósito e resultados.',
  metodo: {
    titulo: 'Método ROOTS',
    intro: 'Cinco etapas, uma por letra. Clique em cada uma para entender o que fazemos nela.',
  },
  comoTrabalhamos: {
    titulo: 'Como trabalhamos',
    pilares: {
      essenciais: ['Disponibilidade', 'Confiabilidade'],
      tecnicos: [
        'Planejamento estratégico',
        'Campanhas personalizadas',
        'Acompanhamento e otimização',
        'Gerenciamento do investimento',
        'Análise dos dados coletados',
        'Relatórios e reuniões',
        'Geração de posicionamento',
        'Leads reais e conversões',
      ],
    } satisfies Pilares,
  },
  quemFaz: {
    titulo: 'Sobre o José',
    texto:
      'José Ribeiro, fundador da Roots. Acompanha de perto cada conta, do planejamento à execução da estratégia.',
    // PENDENTE: valores reais; não inventar números.
    numeros: [
      { rotulo: 'Clientes atendidos', valor: '[PENDENTE: número de clientes atendidos]' },
      { rotulo: 'Anos de atuação', valor: '[PENDENTE: anos de atuação]' },
      { rotulo: 'Volume investido em mídia', valor: '[PENDENTE: volume investido em mídia]' },
    ],
  },
}

export const blogPagina = {
  titulo: 'Blog',
  descricao:
    'Artigos sobre tráfego pago, sites e landing pages, presença no Google, conteúdo para redes sociais e bastidores e resultados de clientes.',
  vazio: 'Nenhum artigo publicado ainda.',
  conviteTitulo: 'Quer aplicar isso no seu negócio?',
  conviteTexto: 'Conte como está seu negócio hoje. Mostramos por onde começar, sem compromisso.',
  conviteCta: 'Conversar no WhatsApp',
}

export const paginasMeta = {
  inicio: {
    titulo: 'Roots Marketing Digital | Seu anúncio traz gente. Nós trazemos cliente.',
    descricao:
      'Marketing digital com princípios, propósito e resultados. Tráfego pago, conteúdo, social media, presença no Google e sites.',
  },
  servicos: {
    titulo: 'Serviços',
    descricao:
      'Tráfego pago, conteúdo e copy, social media, presença no Google e sites. O que a Roots executa.',
  },
  sobre: {
    titulo: 'Sobre a Roots',
    descricao:
      'Agência de marketing digital com atuação em todo o Brasil. Conheça o método ROOTS e quem executa.',
  },
}
