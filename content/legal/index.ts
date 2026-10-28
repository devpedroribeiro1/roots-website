import { config } from '@/lib/config'
import type { PaginaLegal } from '@/lib/types'

const nome = config.nomeFantasia
const email = config.email
const atualizadoEm = '9 de outubro de 2026'

// Textos genéricos. Recomenda-se revisão por responsável jurídico antes da publicação.
export const politicaPrivacidade: PaginaLegal = {
  titulo: 'Política de privacidade',
  atualizadoEm,
  secoes: [
    {
      titulo: 'Quem somos',
      paragrafos: [
        `Esta política explica como a ${nome} coleta, usa, armazena e protege dados pessoais de quem visita este site, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD).`,
        `A ${nome} é a controladora dos dados pessoais tratados por meio deste site. Dúvidas ou solicitações sobre seus dados podem ser enviadas para ${email}.`,
      ],
    },
    {
      titulo: 'Quais dados coletamos',
      paragrafos: [
        'Dados que você nos fornece: quando você entra em contato conosco por WhatsApp, e-mail ou outro canal indicado no site, recebemos as informações que você decide compartilhar, como nome, telefone, e-mail e o conteúdo da mensagem.',
        'Dados de navegação: ao visitar o site, podem ser coletadas automaticamente informações como endereço IP, tipo de navegador e dispositivo, páginas acessadas, tempo de permanência e origem do acesso, por meio de cookies e tecnologias semelhantes.',
      ],
    },
    {
      titulo: 'Para que usamos os dados',
      paragrafos: [
        'Usamos os dados para responder aos seus contatos, apresentar nossos serviços quando solicitado, entender como o site é utilizado, melhorar seu conteúdo e desempenho, e cumprir obrigações legais e regulatórias.',
        'Não vendemos dados pessoais a terceiros.',
      ],
    },
    {
      titulo: 'Bases legais',
      paragrafos: [
        'Tratamos dados pessoais com base nas hipóteses previstas no artigo 7º da LGPD, em especial: o seu consentimento; o legítimo interesse em operar, analisar e melhorar o site; a execução de procedimentos preliminares a um contrato, quando você solicita informações sobre nossos serviços; e o cumprimento de obrigação legal ou regulatória.',
      ],
    },
    {
      titulo: 'Cookies',
      paragrafos: [
        'Cookies são pequenos arquivos armazenados no seu navegador. Este site pode utilizar cookies essenciais, necessários para o funcionamento básico, e cookies de desempenho e análise, que nos ajudam a entender como os visitantes usam o site.',
        'Cookies de análise podem ser fornecidos por terceiros, como ferramentas de medição de audiência, que tratam os dados de acordo com suas próprias políticas.',
        'Você pode bloquear ou apagar cookies a qualquer momento nas configurações do seu navegador. O bloqueio de alguns cookies pode afetar o funcionamento de partes do site.',
      ],
    },
    {
      titulo: 'Compartilhamento de dados',
      paragrafos: [
        'Os dados podem ser compartilhados com prestadores de serviço que nos ajudam a operar o site e a nos comunicar com você, como serviços de hospedagem, de análise de audiência e de mensagens, sempre na medida necessária para essas finalidades.',
        'Também podemos compartilhar dados quando exigido por lei, por ordem judicial ou por solicitação de autoridade competente.',
      ],
    },
    {
      titulo: 'Links para outros sites',
      paragrafos: [
        'Este site contém links para serviços de terceiros, como WhatsApp e redes sociais. Ao acessá-los, você estará sujeito às políticas de privacidade desses serviços, pelas quais não somos responsáveis.',
      ],
    },
    {
      titulo: 'Armazenamento e segurança',
      paragrafos: [
        'Mantemos os dados pessoais apenas pelo tempo necessário para cumprir as finalidades descritas nesta política ou para atender a obrigações legais.',
        'Adotamos medidas técnicas e organizacionais razoáveis para proteger os dados contra acessos não autorizados, perda ou alteração. Nenhum sistema, porém, é totalmente imune a incidentes de segurança.',
      ],
    },
    {
      titulo: 'Seus direitos',
      paragrafos: [
        'Nos termos da LGPD, você pode solicitar a qualquer momento: confirmação da existência de tratamento; acesso aos seus dados; correção de dados incompletos, inexatos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei; portabilidade; informação sobre com quem seus dados foram compartilhados; e revogação do consentimento.',
        `Para exercer esses direitos, escreva para ${email}. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      titulo: 'Crianças e adolescentes',
      paragrafos: [
        'Este site não é direcionado a crianças e adolescentes, e não coletamos intencionalmente dados pessoais desse público.',
      ],
    },
    {
      titulo: 'Alterações desta política',
      paragrafos: [
        'Esta política pode ser atualizada periodicamente. A versão vigente estará sempre disponível nesta página, com a data da última atualização indicada no topo.',
      ],
    },
  ],
}

export const termosUso: PaginaLegal = {
  titulo: 'Termos de uso',
  atualizadoEm,
  secoes: [
    {
      titulo: 'Aceitação dos termos',
      paragrafos: [
        `Estes termos regulam o uso do site da ${nome}. Ao acessar ou utilizar o site, você declara que leu e concorda com estes termos. Caso não concorde, recomendamos que não utilize o site.`,
      ],
    },
    {
      titulo: 'Uso do site',
      paragrafos: [
        'O site tem finalidade informativa e de contato. Você se compromete a utilizá-lo de forma lícita, sem violar direitos de terceiros e sem praticar atos que possam danificar, sobrecarregar ou comprometer o seu funcionamento.',
        'É proibido tentar obter acesso não autorizado a sistemas ou áreas restritas, utilizar meios automatizados para extrair conteúdo de forma abusiva, ou empregar o site para enviar conteúdo ilegal, ofensivo ou enganoso.',
      ],
    },
    {
      titulo: 'Propriedade intelectual',
      paragrafos: [
        `Todo o conteúdo do site, incluindo textos, marcas, logotipos, imagens, layout e código, pertence à ${nome} ou a seus licenciantes e é protegido pela legislação de propriedade intelectual.`,
        'É proibido reproduzir, distribuir, modificar ou utilizar esse conteúdo para fins comerciais sem autorização prévia e por escrito.',
      ],
    },
    {
      titulo: 'Informações publicadas',
      paragrafos: [
        'As informações do site têm caráter informativo e podem ser alteradas sem aviso prévio. Elas não constituem proposta comercial vinculante nem garantia de resultados.',
        'Condições, escopo e valores de qualquer serviço são definidos apenas em proposta ou contrato específico.',
      ],
    },
    {
      titulo: 'Links para outros sites',
      paragrafos: [
        'O site pode conter links para sites e serviços de terceiros. Não controlamos esses conteúdos e não nos responsabilizamos por eles, nem por suas práticas de privacidade.',
      ],
    },
    {
      titulo: 'Limitação de responsabilidade',
      paragrafos: [
        'Buscamos manter o site disponível e com informações corretas, mas não garantimos que ele estará livre de interrupções, erros ou falhas.',
        'Na extensão permitida pela lei, não nos responsabilizamos por danos decorrentes do uso ou da impossibilidade de uso do site, nem por decisões tomadas exclusivamente com base nas informações nele publicadas.',
      ],
    },
    {
      titulo: 'Privacidade',
      paragrafos: [
        'O tratamento de dados pessoais realizado por meio do site está descrito na nossa política de privacidade, que integra estes termos.',
      ],
    },
    {
      titulo: 'Alterações destes termos',
      paragrafos: [
        'Estes termos podem ser atualizados a qualquer momento. A versão vigente estará sempre disponível nesta página, com a data da última atualização indicada no topo.',
      ],
    },
    {
      titulo: 'Legislação aplicável',
      paragrafos: [
        'Estes termos são regidos pelas leis da República Federativa do Brasil. Eventuais conflitos serão resolvidos no foro do domicílio do usuário, conforme a legislação de defesa do consumidor.',
      ],
    },
    {
      titulo: 'Contato',
      paragrafos: [`Dúvidas sobre estes termos podem ser enviadas para ${email}.`],
    },
  ],
}
