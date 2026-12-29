import type { AnaliseRoots, EtapaRoots, TrechoDeclaracao } from '@/lib/types'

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
      'O Método ROOTS descobre o que dizer, organiza a mensagem e só então dá forma ao anúncio, ao post ou à página. Tudo começa por cinco análises: clique em cada letra.',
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

// Fonte: documento oficial do Método ROOTS. A ordem é R, O (Ordem), O (Origem), T, S.
export const metodoRoots: EtapaRoots[] = [
  {
    letra: 'R',
    palavra: 'Raiz',
    explicacao:
      'O que o seu negócio é em essência, e o que ele não é. O resultado é uma frase que define a empresa e o que a diferencia.',
  },
  {
    letra: 'O',
    palavra: 'Ordem',
    explicacao:
      'Como o seu negócio se compara aos outros: onde está à frente, onde está atrás e o que só ele tem.',
  },
  {
    letra: 'O',
    palavra: 'Origem',
    explicacao:
      'De onde o seu negócio vem e o que ele provoca: a necessidade que o fez nascer e o que muda na vida do cliente.',
  },
  {
    letra: 'T',
    palavra: 'Território',
    explicacao:
      'Onde, quando e em que contexto o seu negócio atua: o público, a região, a época do ano e as oportunidades de agora.',
  },
  {
    letra: 'S',
    palavra: 'Sustentação',
    explicacao:
      'O que prova tudo isso: depoimentos, avaliações, resultados e números que o cliente consegue verificar.',
  },
]

// Fonte: documento oficial do Método ROOTS (dezembro de 2026).
export const oMetodo = {
  titulo: 'Antes dos frutos, existem as raízes.',
  descricao:
    'O Método ROOTS é a forma como a Roots descobre, organiza e expressa a mensagem de uma empresa, antes de qualquer anúncio, post ou página.',
  cta: 'Conversar no WhatsApp',
  indiceRotulo: 'As três fases do Método ROOTS',
  // `id` é a âncora da seção de cada fase
  fases: [
    { id: 'descobrir', nome: 'Descobrir', arvore: 'a raiz' },
    { id: 'organizar', nome: 'Organizar', arvore: 'o tronco' },
    { id: 'expressar', nome: 'Expressar', arvore: 'os galhos e frutos' },
  ],
  porQue: {
    titulo: 'O anúncio é fruto. A Roots começa pela raiz.',
    paragrafos: [
      'Muitas agências começam pelo que aparece: o anúncio, o post bonito, a página. A Roots primeiro entende quem a empresa é, de onde vem, como se compara, onde atua e o que prova isso. Só então comunica.',
      'Descobrir, organizar, expressar: são os passos que oradores usam há mais de dois mil anos para convencer. Vêm da retórica clássica, de Aristóteles, Cícero e Quintiliano. A Roots aplica esses passos ao marketing.',
    ],
  },
  descobrir: {
    titulo: 'Descobrir: a raiz.',
    texto:
      'Levantamos tudo o que é verdadeiro e relevante sobre o negócio, em cinco análises. Uma para cada letra. Na retórica, esta fase se chama Inventio.',
    resultadoRotulo: 'Resultado',
    // na mesma ordem de `metodoRoots`, de onde vêm a letra e a palavra
    letras: [
      {
        id: 'raiz',
        ferramenta: 'Definição',
        pergunta: 'O que este negócio é?',
        apoio: [
          'E o que ele não é?',
          'Se tirar tudo o que é acessório, o que sobra?',
          'Como ele se define numa única frase?',
        ],
        resultado: 'Uma frase de definição: o grupo a que o negócio pertence e o que o diferencia dentro dele.',
      },
      {
        id: 'ordem',
        ferramenta: 'Comparação',
        pergunta: 'Como ele se compara aos outros?',
        apoio: [
          'Com quem o cliente final compara este negócio?',
          'Onde ele está à frente? Onde está atrás?',
          'O que só ele tem?',
        ],
        resultado: 'Um quadro de pontos positivos e negativos frente aos concorrentes.',
      },
      {
        id: 'origem',
        ferramenta: 'Relação',
        pergunta: 'De onde ele vem e o que provoca?',
        apoio: [
          'Que dor ou necessidade deu origem a ele?',
          'O que muda para o cliente depois?',
          'Que consequências ruins ele evita?',
        ],
        resultado: 'A história de origem e a transformação que o negócio entrega.',
      },
      {
        id: 'territorio',
        ferramenta: 'Circunstância',
        pergunta: 'Onde, quando e em que contexto ele atua?',
        apoio: [
          'Em que momento o cliente ideal precisa deste negócio?',
          'O que a região valoriza?',
          'Que oportunidade existe agora? O que não é possível fazer ali?',
        ],
        resultado: 'Um mapa do território: público, praça, calendário e oportunidades.',
      },
      {
        id: 'sustentacao',
        ferramenta: 'Testemunho',
        pergunta: 'O que prova tudo isso?',
        apoio: [
          'Quem pode falar por este negócio?',
          'Que números ele tem?',
          'Que provas o cliente final consegue verificar sozinho?',
        ],
        resultado: 'Um banco de provas, separado por tipo.',
      },
    ] satisfies AnaliseRoots[],
  },
  organizar: {
    titulo: 'Organizar: o tronco.',
    texto:
      'Do que foi descoberto, escolhemos o que entra na mensagem e em que ordem. É a Dispositio: seis partes, da abertura à chamada, que servem de esqueleto para página de vendas, vídeo, apresentação ou anúncio.',
    // a declaração de posicionamento: cada lacuna mostra a letra de onde vem a resposta
    declaracao: [
      { antes: 'Para', lacuna: 'seu público', depois: ',', letra: 'Território' },
      { antes: 'sua empresa é', lacuna: 'o que ela é', depois: '', letra: 'Raiz' },
      { antes: 'que', lacuna: 'o que a diferencia', depois: ',', letra: 'Ordem' },
      { antes: 'porque', lacuna: 'o que prova', depois: '.', letra: 'Sustentação' },
    ] satisfies TrechoDeclaracao[],
    nota: 'A Origem entra na narrativa e na chamada: a história de onde o negócio vem e a transformação que ele entrega.',
    // Material interno da Roots: não chega ao cliente, e o texto não pode prometer entrega.
    definicoesRotulo: 'O que definimos aqui',
    definicoes: [
      'Declaração de posicionamento',
      'Mensagem central em uma frase',
      'Três pilares de mensagem',
      'Estrutura-mestre de discurso',
    ],
  },
  expressar: {
    titulo: 'Expressar: os galhos e frutos.',
    texto:
      'Agora a mensagem ganha as palavras, o tom e o estilo certos para o público. É a Elocutio: nela definimos o guia de voz da marca, que orienta anúncio, post, legenda e roteiro.',
    revisaoTitulo: 'Toda peça passa por quatro perguntas antes de ir ao ar.',
    revisao: [
      { nome: 'Correção', pergunta: 'Está escrito sem erros, do jeito que a marca fala?' },
      { nome: 'Clareza', pergunta: 'O público entende na primeira leitura, sem esforço?' },
      { nome: 'Adequação', pergunta: 'O tom combina com o público, o canal e o momento?' },
      { nome: 'Ornamento', pergunta: 'Há uma imagem, metáfora ou frase que fique na memória?' },
    ],
    // Material interno, como em `organizar`.
    definicoesRotulo: 'O que definimos aqui',
    definicoes: [
      'Tom de voz',
      'Vocabulário',
      'Tagline em até sete palavras',
      'Bios para Instagram, Google Meu Negócio e WhatsApp',
      'Figuras da marca',
    ],
  },
  diaADia: {
    titulo: 'Como trabalhamos no dia a dia.',
    compromissos: [
      {
        nome: 'Sempre disponíveis',
        texto:
          'Para nunca te deixar na mão. No dia a dia da parceria, respondemos o mais rápido possível para dar o suporte que você merece.',
      },
      {
        nome: 'Palavra cumprida',
        texto:
          'O que combinamos com você, nós fazemos. Se algo precisar mudar no caminho, você fica sabendo por nós, com o motivo.',
      },
    ],
  },
  quemFaz: {
    titulo: 'José Ribeiro acompanha cada conta de perto.',
    texto: 'Fundador da Roots, está em cada conta, do planejamento à execução da estratégia.',
    atuacao: 'Atuação em todo o Brasil.',
    link: 'Ver resultados',
    foto: { src: '/fotos/jose-ribeiro.jpg', alt: 'José Ribeiro' },
    // PENDENTE: valores reais; não inventar números. Valores pendentes não aparecem na página.
    numeros: [
      { rotulo: 'Clientes atendidos', valor: '[PENDENTE: número de clientes atendidos]' },
      { rotulo: 'Anos de atuação', valor: '[PENDENTE: anos de atuação]' },
      { rotulo: 'Volume investido em mídia', valor: '[PENDENTE: volume investido em mídia]' },
    ],
  },
  fechamento: {
    titulo: 'Vamos olhar a raiz do seu negócio?',
    texto:
      'Tudo começa por entender o que o seu negócio é, de onde vem e como se compara aos outros. A primeira conversa é sem compromisso.',
    cta: 'Conversar no WhatsApp',
  },
}

export const resultados = {
  abertura: {
    titulo: 'Não acredite só na nossa palavra.',
    // o texto se monta com o que existe: "Veja" + `provas` presentes na página
    veja: 'Veja',
    semDados: 'Conte como está seu negócio hoje.',
    indiceRotulo: 'Nesta página',
  },
  provas: {
    casos: 'os resultados',
    depoimentos: 'o que os clientes dizem',
    sites: 'os sites que já entregamos',
  },
  indice: { casos: 'Resultados', depoimentos: 'Depoimentos', sites: 'Sites', clientes: 'Clientes' },
  casos: { titulo: 'O que mudou para cada cliente.', execucao: 'O que a Roots faz' },
  depoimentos: { titulo: 'Nas palavras de quem contratou.' },
  sites: { titulo: 'Sites no ar. Pode visitar.' },
  clientes: { titulo: 'Empresas atendidas pela Roots.' },
  fechamento: {
    titulo: 'E o seu negócio, como está hoje?',
    texto: 'Conte para a gente. Mostramos onde estão as oportunidades e por onde começar, sem compromisso.',
    cta: 'Conversar no WhatsApp',
  },
}

export const blogPagina = {
  // usado no título da aba, na trilha e nas páginas 2 em diante
  titulo: 'Blog',
  chamada: 'Marketing digital para quem tem um negócio para tocar.',
  descricao:
    'Artigos sobre tráfego pago, sites e landing pages, presença no Google, conteúdo para redes sociais e bastidores e resultados de clientes.',
  vazio: {
    titulo: 'Os primeiros artigos estão a caminho.',
    texto: 'Enquanto isso, conheça como a Roots trabalha.',
    caminhos: [
      {
        href: '/o-metodo',
        nome: 'O Método ROOTS',
        resumo: 'Como a Roots descobre, organiza e expressa a mensagem de uma empresa.',
      },
      { href: '/solucoes', nome: 'Soluções', resumo: 'O que cada solução resolve e como elas se encaixam.' },
    ],
  },
  fechamentoTitulo: 'Prefere conversar sobre o seu caso?',
  indiceTitulo: 'Neste artigo',
  relacionadosTitulo: 'Leia também',
  conviteTitulo: 'Quer aplicar isso no seu negócio?',
  // vale para a lista e para o fim de cada artigo
  conviteTexto:
    'Traga a sua dúvida e conte como é o seu negócio. Conversamos sobre o que dá para aplicar na prática, sem compromisso.',
  conviteCta: 'Conversar no WhatsApp',
}

export const paginasMeta = {
  inicio: {
    titulo: 'Roots Marketing Digital | Tráfego pago, conteúdo e sites',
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
      'Antes dos frutos, existem as raízes. Conheça o Método ROOTS: como a Roots descobre, organiza e expressa a mensagem de uma empresa.',
  },
  resultados: {
    titulo: 'Resultados',
    descricao:
      'Conheça as empresas atendidas pela Roots Marketing Digital e o que elas dizem sobre o trabalho.',
    // sem depoimento, caso nem site publicado
    descricaoSoClientes: 'Conheça as empresas atendidas pela Roots Marketing Digital.',
  },
}
