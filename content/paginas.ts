import type { EtapaRoots, Pilares } from '@/lib/types'

export const home = {
  hero: {
    // `destaque` é a segunda linha do título, em verde-limão; a palavra final ganha o traço de raiz.
    titulo: 'Impulsionar traz gente,',
    destaque: 'nós trazemos cliente.',
    subtitulo: 'Marketing digital com princípios, propósito e resultados.',
    cta: 'Agendar ligação',
    ctaNota: 'Pelo WhatsApp, sem compromisso.',
    marcas: 'Marcas atendidas pela Roots',
  },
  diagnostico: {
    titulo: 'Se você se reconhece aqui, o problema não está onde parece.',
    itens: [
      'Investe em anúncio e não sabe exatamente o que foi convertido em resultado.',
      'Busca seu serviço e encontra o concorrente primeiro.',
      'O mês bom depende de indicação, não de processo.',
    ],
    // a virada: os suspeitos de sempre são riscados e o veredito aparece em seguida
    suspeitosIntro: 'Quando o resultado não vem, a culpa costuma ir para',
    suspeitos: ['o algoritmo', 'a verba', 'a plataforma'],
    suspeitosLeitura: 'o algoritmo, a verba ou a plataforma. Nenhum deles é o problema.',
    veredito: 'Mas o que falta é',
    vereditoDestaque: 'estrutura.',
    vereditoTexto:
      'Anúncio sem método traz gente. Estrutura e método são o que transformam gente em cliente.',
  },
  metodo: {
    titulo: 'Estrutura, não achismo.',
    intro:
      'Nossa estrutura tem nome: o Método ROOTS. Cinco etapas em ordem, cada uma apoiada na anterior. Clique em cada letra para ver o que fazemos nela.',
    link: 'Conheça o Método',
  },
  servicos: { titulo: 'O que a Roots faz.', link: 'Ver todas as soluções' },
  clientes: { titulo: 'O que os clientes dizem.', link: 'Ver resultados' },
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

export const oMetodo = {
  titulo: 'O Método',
  descricao:
    'Agência de marketing digital com atuação em todo o Brasil. Marketing digital com princípios, propósito e resultados.',
  metodoIntro: 'Cinco etapas, uma por letra. Clique em cada uma para entender o que fazemos nela.',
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

export const resultados = {
  titulo: 'Resultados',
  descricao:
    'O que a Roots já conquistou com os parceiros, o que eles dizem sobre o trabalho e os sites que colocamos no ar.',
  vazio: 'Os primeiros cases estão chegando. Enquanto isso, fale com a gente.',
  numeros: { titulo: 'Resultados com parceiros' },
  depoimentos: { titulo: 'O que os parceiros dizem' },
  sites: { titulo: 'Sites realizados', link: 'Visitar site' },
  fechamento: {
    titulo: 'O próximo resultado pode ser o seu.',
    cta: 'Conversar no WhatsApp',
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
    titulo: 'Roots Marketing Digital | Impulsionar traz gente, nós trazemos cliente.',
    descricao:
      'Marketing digital com princípios, propósito e resultados. Tráfego pago, conteúdo, social media, presença no Google e sites.',
  },
  solucoes: {
    titulo: 'Soluções',
    descricao:
      'Tráfego pago, conteúdo e copy, social media, presença no Google e sites. O que a Roots faz.',
  },
  oMetodo: {
    titulo: 'O Método ROOTS',
    descricao:
      'Agência de marketing digital com atuação em todo o Brasil. Conheça o método ROOTS e quem executa.',
  },
  resultados: {
    titulo: 'Resultados',
    descricao:
      'Resultados que a Roots já conquistou com os parceiros, o que eles dizem sobre o trabalho e os sites já entregues.',
  },
}
