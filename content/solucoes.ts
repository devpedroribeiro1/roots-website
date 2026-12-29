/**
 * Textos da página Soluções (/solucoes). Nome e "inclui" de cada solução
 * vêm de content/servicos.ts; aqui fica só o que é exclusivo da página.
 * [V] = afirmação sobre a Roots a validar com o cliente.
 */
export type SolucaoTexto = {
  /** Id da seção na página, usado nos links internos. */
  ancora: string
  /** Fala do visitante que se reconhece no problema. */
  situacao: string
  resolve: string
  /** Outras soluções com que esta se conecta, pelo nome; vazio = todas. */
  juntoCom: string[]
  juntoFrase: string
}

export const solucoesPagina = {
  abertura: {
    // cada item é uma linha do título
    titulo: ['Cinco soluções.', 'Uma estrutura só.'],
    // [V]
    texto:
      'Anúncio, conteúdo, redes, Google e site rendem mais quando trabalham juntos. Veja o que cada um resolve e como eles se encaixam.',
    cta: 'Conversar no WhatsApp',
    situacoesTitulo: 'O que mais parece com o seu caso?',
  },
  lista: {
    titulo: 'O que cada uma resolve.',
    inclui: 'Inclui',
    juntoCom: 'Trabalha junto com',
    juntoTodas: 'todas as outras',
    linkSites: 'Ver sites realizados',
  },
  // Termos do documento oficial do Método ROOTS (dezembro de 2026).
  arvore: {
    titulo: 'Toda solução nasce da mesma raiz.',
    texto:
      'O anúncio, o post e a página são o que o público vê. Antes deles vêm a mensagem e, antes dela, o que a Roots descobre sobre o seu negócio.',
    // os itens são as próprias soluções
    frutos: { nome: 'Frutos', frase: 'As cinco soluções. Todas nascem da mesma mensagem.' },
    tronco: {
      nome: 'Tronco',
      frase: 'A mensagem, que a Roots organiza antes de criar qualquer peça.',
      itens: ['Posicionamento', 'Mensagem central', 'Três pilares de mensagem'],
    },
    // os itens são as etapas de `metodoRoots`
    raizes: { nome: 'Raízes', frase: 'O que não se vê, mas sustenta tudo: as cinco análises do Método ROOTS.' },
    link: 'Conheça o Método',
  },
  fechamento: {
    titulo: 'Não sabe por qual começar?',
    texto:
      'Conte o que está travando o seu negócio hoje. Mostramos por qual das cinco soluções faz sentido começar, sem compromisso.',
    cta: 'Conversar no WhatsApp',
  },
}

/** Chave = `nome` do serviço em content/servicos.ts. */
export const solucoesTextos: Record<string, SolucaoTexto> = {
  'Tráfego pago': {
    ancora: 'trafego-pago',
    situacao: 'Invisto em anúncio e não sei o que voltou.',
    resolve: 'Anúncios para o público certo, com a verba acompanhada de perto.', // [V]
    juntoCom: ['Conteúdo e copy', 'Sites'],
    juntoFrase: 'O anúncio leva a pessoa até a porta. O texto e a página ajudam a decidir.',
  },
  'Conteúdo e copy': {
    ancora: 'conteudo-e-copy',
    situacao: 'Eu publico e anuncio, mas não fica claro por que escolher a minha empresa.',
    resolve: 'O motivo para escolher a sua empresa, dito com clareza.', // [V]
    juntoCom: [],
    juntoFrase: 'É o mesmo argumento no anúncio, no post e no site.', // [V]
  },
  'Social media': {
    ancora: 'social-media',
    situacao: 'Minhas redes estão paradas ou sem rumo.',
    resolve: 'Redes com calendário e identidade, para quem chega encontrar uma empresa ativa.', // [V]
    juntoCom: ['Tráfego pago'],
    juntoFrase: 'Quem vê o anúncio pode visitar o perfil antes de chamar.',
  },
  'Presença no Google': {
    ancora: 'presenca-no-google',
    situacao: 'Buscam o meu serviço e encontram o concorrente primeiro.',
    resolve: 'Para a sua empresa ser encontrada por quem já procura o que você vende na região.', // [V]
    juntoCom: ['Sites'],
    juntoFrase: 'O perfil no Google apresenta a empresa. O site aprofunda.',
  },
  Sites: {
    ancora: 'sites',
    situacao: 'Mando o cliente para um site que não ajuda a vender, ou nem tenho site.',
    resolve: 'Sites de uma ou mais páginas e landing pages, feitos para a pessoa entender a oferta e entrar em contato.',
    juntoCom: ['Tráfego pago', 'Presença no Google'],
    juntoFrase: 'É para onde o anúncio e a busca podem levar.',
  },
}
