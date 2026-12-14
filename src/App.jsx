import { useEffect, useRef, useState } from 'react'
import vectorCadProduct from './assets/vectorcad-product.png'
import metroCrimeCity from './assets/metro-crime-city.jpg'
import metroCrimeIcon from './assets/metro-crime-icon.png'
import bolsoCover from './assets/bolso-cover.jpg'
import lastOfficeCover from './assets/lastoffice-cover.jpg'
import apontamentoCover from './assets/apontamento-horas.jpg'
import futebolCover from './assets/futebol-analytics.jpg'
import metroCrimeClip from './assets/metro-crime-clip.mp4'
import metroCrimePoster from './assets/metro-crime-poster.jpg'
import vetorCadClip from './assets/vetorcad-clip.mp4'
import vetorCadPoster from './assets/vetorcad-poster.jpg'
import './App.css'
import './products.css'
import Flag from './Flag.jsx'
import { LanguageProvider, splitPath, useLang } from './i18n.jsx'
import { posts } from './blog.js'
import { nerdFacts } from './nerd.js'
import { CountUp, NetworkCanvas, ScrollProgressBar, useCardSpotlight } from './effects.jsx'
import { applySeo, findPost } from './seo.js'
import { languages } from './translations.js'

const vectorCadFeatures = [
  'Imagem para vetor',
  'Exportação DXF',
  'Arquivos SVG',
  'Modelo 3D',
  'Processamento assistido',
]

const products = [
  {
    id: 'vetorcad',
    code: 'Produto 01',
    name: 'VetorCAD',
    category: 'Software de engenharia',
    status: 'Em operação',
    description:
      'Envie uma imagem e receba um desenho vetorial limpo, pronto para abrir no CAD, cortar a laser ou usinar no CNC.',
    tags: ['Imagem para vetor', 'DXF e SVG', 'Modelo 3D'],
    about: {
      lead: 'Redesenhar uma imagem à mão leva horas e quase sempre perde precisão. O VetorCAD segue os contornos do original, reconhece linhas, círculos e arcos e entrega SVG e DXF editáveis em poucos cliques.',
      audience: 'Projetistas, engenheiros, marcenarias, serralherias e oficinas de corte e gravação que precisam levar um desenho da imagem para a máquina.',
      points: [
        'Converte PNG, JPG, WEBP, TIF e TIFF em SVG e DXF editáveis',
        'Contornos nítidos e sem serrilhado, com linhas retas alinhadas e reconhecimento de círculos e arcos',
        'Escala calibrada: informe uma medida conhecida do desenho e o arquivo sai no tamanho real',
        'Controles de limpeza e simplificação para cada tipo de imagem',
        'Conta própria, com histórico dos arquivos e planos de uso',
      ],
    },
    href: 'https://vetorcad.com.br',
    cta: 'Abrir VetorCAD',
    anchor: '/#vectorcad',
    image: vectorCadProduct,
    video: vetorCadClip,
    poster: vetorCadPoster,
    imageAlt: 'Tela do VetorCAD convertendo uma imagem técnica em vetores CAD',
    accent: 'blue',
  },
  {
    id: 'metro-crime',
    code: 'Produto 02',
    name: 'Metro Crime VI',
    category: 'Jogo de ação em mundo aberto',
    status: 'Disponível para jogar',
    description:
      'Uma metrópole 2.5D para explorar de carro, moto, helicóptero e caça. Siga missões, trabalhe de plantão nos serviços de emergência ou construa seu império, direto no navegador.',
    tags: ['Mundo aberto 2.5D', 'Roda no navegador', 'Instalável como app'],
    about: {
      lead: 'Metro Crime VI coloca uma cidade inteira nas suas mãos. Sem instalar nada, você dirige, voa, trabalha de plantão ou monta seus negócios, e pode instalar o jogo como app para jogar em tela cheia.',
      audience: 'Quem gosta de jogos de mundo aberto e quer jogar rápido, direto no navegador ou instalado como app.',
      points: [
        'Cidade de 18000 × 18000 com praia, aeroporto, porto e zona rural',
        'Carros, motos, lanchas, helicópteros e caça, com clima que muda sozinho',
        'Plantão na polícia, nos bombeiros ou no SAMU',
        'Gangues e territórios, assaltos, rachas, imóveis e negócios',
        'Celular dentro do jogo com mapa, rotas, contatos e aplicativos',
        'Teclado e mouse, toque no celular ou manete de PS4, PS5 e Xbox',
      ],
    },
    href: 'https://fer23d.github.io/metro-crime-vi/',
    cta: 'Jogar agora',
    anchor: '/#metro-crime',
    image: metroCrimeCity,
    video: metroCrimeClip,
    poster: metroCrimePoster,
    imageAlt: 'Cruzamento de uma praça no Metro Crime VI visto de cima, com carros e uma missão em destaque',
    accent: 'pink',
  },
]

const metroCrimeHighlights = [
  { title: 'Cidade aberta', text: 'Mapa de 18000 × 18000 com praia, aeroporto, porto, zona rural e dezenas de bairros.' },
  { title: 'Terra, mar e ar', text: 'Carros, motos, lanchas, helicópteros e caça, com física de voo e clima que muda sozinho.' },
  { title: 'Serviços de emergência', text: 'Trabalhe de plantão na polícia, nos bombeiros ou no SAMU e chame reforços pelo celular.' },
  { title: 'Economia e negócios', text: 'Compre imóveis, abra negócios, faça fretes, aposte em rachas e melhore seus carros.' },
  { title: 'Celular dentro do jogo', text: 'Mapa interativo com rotas, contatos, SMS, câmera e aplicativos próprios.' },
  { title: 'Jogue como quiser', text: 'Teclado e mouse, toque no celular ou manete de PS4, PS5 e Xbox, com controles personalizáveis.' },
]

const solutionGroups = [
  {
    id: 'engenharia',
    label: 'Engenharia',
    text: 'Ferramentas técnicas para projetos, desenho e produção.',
    ids: ['vetorcad'],
  },
  {
    id: 'gestao',
    label: 'Gestão',
    text: 'Controle de jornada, equipes e processos corporativos.',
    ids: ['apontamento-horas'],
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    text: 'Organização de receitas, despesas, benefícios e investimentos.',
    ids: ['bolso'],
  },
  {
    id: 'esportes',
    label: 'Esportes',
    text: 'Análise de desempenho de atletas e equipes com dados reais de jogo.',
    ids: ['futebol-analytics'],
  },
]

const solutions = [
  products[0],
  {
    id: 'apontamento-horas',
    code: 'Solução 02',
    name: 'Apontamento de Horas',
    category: 'Gestão corporativa',
    status: 'Em operação',
    description:
      'Registre as horas de cada projeto e atividade, acompanhe saldos e resolva folgas e ajustes de carga horária em um só lugar.',
    tags: ['Banco de horas', 'Três perfis de acesso', 'RDO em PDF'],
    about: {
      lead: 'Controlar jornada em planilhas e mensagens gera erro e retrabalho. O Apontamento de Horas reúne lançamentos, saldos, calendário e solicitações em um só sistema, com a visão certa para quem lança, para quem aprova e para quem decide.',
      audience: 'Empresas de projeto e engenharia que controlam horas por projeto e atividade e precisam de saldos confiáveis.',
      points: [
        'Três perfis: Colaborador, Supervisor e Diretoria/Administração',
        'Apontamentos com saldos por dia, mês, período e total',
        'Calendário com feriados e eventos corporativos',
        'Solicitações de folga e de alteração de carga horária',
        'Importação de Lista de Documentos (Excel) e RDO em PDF',
        'Acesso por conta Microsoft corporativa e tema claro/escuro',
      ],
    },
    initials: 'AH',
    image: apontamentoCover,
    imageAlt: 'Tela de entrada do Apontamento de Horas, com acesso por conta Microsoft corporativa',
    noLinkLabel: 'Acesso restrito',
    accent: 'cyan',
  },
  {
    id: 'bolso',
    code: 'Solução 03',
    name: 'Bolso',
    category: 'Finanças pessoais',
    status: 'Disponível',
    description:
      'Veja para onde vai o seu dinheiro: lance receitas e despesas, estime o salário líquido, simule investimentos e compare mês a mês.',
    tags: ['Receitas e despesas', 'Benefícios', 'Investimentos'],
    about: {
      lead: 'O Bolso transforma o controle financeiro em uma rotina simples: você registra o que entra e o que sai e vê, em uma só tela, o saldo do mês e o que mudou em relação ao anterior. Cada pessoa tem a sua conta, com registros privados.',
      audience: 'Quem quer clareza sobre o dinheiro do mês sem depender de planilhas complicadas.',
      points: [
        'Registro de receitas e despesas, com consulta por dia',
        'Estimativa de salário líquido e de benefícios',
        'Simulador de investimentos',
        'Comparação entre meses e visão geral do saldo',
        'Modo demonstração com dados fictícios, sem precisar de cadastro',
      ],
    },
    href: 'https://fer23d.github.io/financas-pessoais/',
    cta: 'Abrir Bolso',
    image: bolsoCover,
    imageAlt: 'Painel do Bolso com saldo total e gráfico do fluxo de receitas e despesas do mês',
    accent: 'green',
  },
  {
    id: 'futebol-analytics',
    code: 'Solução 04',
    name: 'Futebol Analytics',
    category: 'Análise esportiva',
    status: 'Protótipo funcional',
    description:
      'Vídeo e sensores de GPS e frequência cardíaca reunidos em um painel por atleta: distância, velocidade, mapa de calor e relatório pronto para imprimir.',
    tags: ['Visão computacional', 'Sensores GPS e FC', 'Relatórios por atleta'],
    about: {
      lead: 'Número solto não ajuda a treinar. O Futebol Analytics cruza o vídeo da partida com os dados dos sensores para mostrar, jogador a jogador, quanto correu, onde atuou e como o corpo respondeu, sempre comparado com a média da posição. Por enquanto roda com uma partida simulada, para desenhar o produto antes dos dados reais.',
      audience: 'Comissões técnicas, preparadores físicos e clubes de campo, society e futsal que querem decidir com dados.',
      points: [
        'Painel do jogador com 12 indicadores comparados à média da posição',
        'Mapa de calor e mapa de ações (passes, finalizações, desarmes)',
        'Replay 2D da partida e prancheta tática interativa',
        'Comparação entre atletas e resumo da equipe',
        'Cruzamento vídeo × sensor e relatório individual para impressão',
        'Cadastro de elenco com consentimento LGPD',
      ],
    },
    image: futebolCover,
    imageAlt: 'Painel do jogador no Futebol Analytics com KPIs físicos, mapa de calor e mapa de ações',
    noLinkLabel: 'Protótipo interno',
    accent: 'violet',
  },
]

const games = [
  products[1],
  {
    id: 'lastoffice',
    code: 'Jogo 02',
    name: 'LastOffice',
    category: 'Estratégia e sobrevivência',
    status: 'Jogável (MVP)',
    description:
      'Após a guerra, você governa o que restou. Equilibre o orçamento, negocie com o Congresso e mantenha o Vault de pé em um jogo de estratégia e sobrevivência.',
    tags: ['Estratégia', 'Roda no navegador', 'Partida salva automaticamente'],
    about: {
      lead: 'No LastOffice, cada decisão pesa: imposto, leis, apoio político e a sobrevivência de quem vive no Vault. Você acompanha os indicadores mês a mês e arca com as consequências de cada escolha.',
      audience: 'Quem gosta de estratégia, gestão e sobrevivência, em partidas que podem ser retomadas depois.',
      points: [
        'Orçamento mensal com controle de Imposto de Renda e IVA',
        'Congresso de 300 assentos, com negociação de apoio por bancada',
        'Leis com efeitos mensais sobre os indicadores do país',
        'Indicadores de PIB, inflação, desemprego, popularidade e caixa',
        'Vault com estruturas como estufa, e superfície com clima severo',
        'Partida salva no navegador, sem precisar instalar nada',
      ],
    },
    href: 'https://fer23d.github.io/simulador-de-presidente/',
    cta: 'Jogar LastOffice',
    image: lastOfficeCover,
    imageAlt: 'Arte de abertura do LastOffice: um sobrevivente e seu cão diante da porta de um Vault em meio a ruínas ao pôr do sol',
    accent: 'amber',
  },
]

const buildStages = [
  {
    id: '01',
    code: 'SFT-CPT',
    title: 'Conceito',
    detail: 'Um problema técnico real é isolado, compreendido e transformado em direção.',
  },
  {
    id: '02',
    code: 'SFT-ARC',
    title: 'Arquitetura',
    detail: 'Regras, dados e restrições definem a estrutura que sustentará o produto.',
  },
  {
    id: '03',
    code: 'SFT-ENG',
    title: 'Engenharia',
    detail: 'Interface, automação e inteligência aplicada são construídas como sistema.',
  },
  {
    id: '04',
    code: 'SFT-SFT',
    title: 'Software',
    detail: 'A arquitetura ganha operação, clareza de uso e capacidade de evolução.',
  },
  {
    id: '05',
    code: 'SFT-PRD',
    title: 'Produto',
    detail: 'A tecnologia entra em uso, resolve o processo e passa a evoluir continuamente.',
  },
]

const manifestoPhases = ['Problema técnico', 'Arquitetura', 'Construção', 'Produto']

const contactCards = [
  {
    title: 'EMAIL',
    content: 'contato@shiftcore.com.br',
    href: 'mailto:contato@shiftcore.com.br',
  },
  {
    title: 'PRIVACIDADE',
    content: 'privacidade.gruposhiftcore@gmail.com',
    href: 'mailto:privacidade.gruposhiftcore@gmail.com',
  },
  {
    title: 'PARCERIAS',
    content: 'Soluções digitais, integrações e projetos tecnológicos.',
    href: null,
  },
  {
    title: 'TECNOLOGIA',
    content: 'Conheça nossas soluções e produtos próprios.',
    href: null,
  },
]

const subjectOptions = ['Parceria', 'Comercial', 'Tecnologia', 'Outros']

const initialContactForm = {
  name: '',
  email: '',
  company: '',
  subject: subjectOptions[0],
  message: '',
}

const searchItems = [
  {
    title: 'Home',
    description: 'Página inicial do Grupo Shiftcore.',
    url: '/#inicio',
    type: 'Institucional',
  },
  {
    title: 'Grupo Shiftcore',
    description: 'Empresa de tecnologia que cria produtos digitais próprios.',
    url: '/#sobre',
    type: 'Institucional',
  },
  {
    title: 'Como construímos',
    description: 'Como a Shiftcore constrói software próprio: do problema técnico ao produto em operação.',
    url: '/#construimos',
    type: 'Institucional',
  },
  {
    title: 'Soluções',
    description: 'VetorCAD, Apontamento de Horas, Bolso e Futebol Analytics.',
    url: '/solucoes',
    type: 'Página',
  },
  {
    title: 'Jogos',
    description: 'Metro Crime VI e LastOffice.',
    url: '/jogos',
    type: 'Página',
  },
  {
    title: 'Apontamento de Horas',
    description: 'Plataforma de banco de horas, folgas e RDO em PDF.',
    url: '/solucoes#gestao',
    type: 'Solução',
  },
  {
    title: 'Bolso',
    description: 'App de finanças pessoais com receitas, despesas, benefícios e investimentos.',
    url: '/solucoes#financeiro',
    type: 'Solução',
  },
  {
    title: 'Futebol Analytics',
    description: 'Estatísticas de futebol com rastreamento por vídeo e sensores nos atletas.',
    url: '/solucoes#esportes',
    type: 'Solução',
  },
  {
    title: 'LastOffice',
    description: 'Jogo de estratégia pós-guerra: governe a nação e sobreviva no Vault.',
    url: '/jogos#lastoffice',
    type: 'Jogo',
  },
  {
    title: 'VetorCAD',
    description: 'Software de engenharia para vetorização, CAD, SVG, DXF e geração 3D.',
    url: '/#vectorcad',
    type: 'Produto',
  },
  {
    title: 'Metro Crime VI',
    description: 'Jogo de ação em mundo aberto 2.5D que roda no navegador e pode ser instalado como app.',
    url: '/#metro-crime',
    type: 'Produto',
  },
  {
    title: 'Contato',
    description: 'Canal oficial para empresas, parceiros e novas oportunidades.',
    url: '/contato',
    type: 'Institucional',
  },
  {
    title: 'Termos de Uso',
    description: 'Termos aplicáveis ao Grupo Shiftcore e seus produtos digitais.',
    url: '/termos-de-uso',
    type: 'Legal',
  },
  {
    title: 'Política de Privacidade',
    description: 'Informações sobre privacidade e tratamento de dados.',
    url: '/politica-de-privacidade',
    type: 'Legal',
  },
  {
    title: 'Política de Cookies',
    description: 'Informações sobre cookies necessários e ausência de rastreamento de terceiros.',
    url: '/politica-de-cookies',
    type: 'Legal',
  },
  {
    title: 'Blog',
    description: 'Artigos institucionais da Shiftcore em preparação.',
    url: '/blog',
    type: 'Blog',
  },
]

const legalPages = {
  '/termos-de-uso': {
    eyebrow: 'Documento legal',
    title: 'Termos de Uso',
    description:
      'Estes termos regulam o acesso e a utilização dos produtos digitais desenvolvidos pelo Grupo Shiftcore, incluindo o VetorCAD.',
    updatedAt: 'Última atualização: agosto de 2026',
    sections: [
      {
        title: '1. Sobre o Grupo Shiftcore',
        body: [
          'O Grupo Shiftcore desenvolve softwares próprios e soluções digitais com foco em engenharia, automação, inteligência artificial e criação de produtos tecnológicos.',
          'A empresa atua na construção de ferramentas digitais destinadas a resolver problemas reais por meio de interfaces técnicas, processamento de dados e fluxos profissionais.',
        ],
      },
      {
        title: '2. Sobre o VetorCAD',
        body: [
          'O VetorCAD, disponível em vetorcad.com.br, é uma plataforma digital criada para apoiar fluxos técnicos de conversão, vetorização e geração de arquivos utilizados em ambientes CAD.',
        ],
        items: [
          'conversão de imagens;',
          'vetorização inteligente;',
          'geração e exportação de arquivos CAD;',
          'exportação em SVG e DXF;',
          'criação de modelos 3D;',
          'ferramentas inteligentes de processamento visual.',
        ],
      },
      {
        title: '3. Aceitação dos termos',
        body: [
          'Ao acessar ou utilizar os serviços, sites, plataformas e produtos digitais do Grupo Shiftcore, o usuário declara que leu, compreendeu e concorda com estes Termos de Uso.',
          'Caso não concorde com qualquer condição apresentada, o usuário deve interromper o uso dos serviços.',
        ],
      },
      {
        title: '4. Responsabilidades do usuário',
        body: [
          'O usuário é responsável por utilizar as plataformas de forma correta, ética e compatível com a legislação aplicável.',
          'Também é de responsabilidade do usuário garantir que possui autorização para enviar, processar ou converter arquivos utilizados nos serviços.',
        ],
        items: [
          'não utilizar os produtos para atividades ilegais, abusivas ou fraudulentas;',
          'não tentar interferir na segurança, infraestrutura ou funcionamento das plataformas;',
          'manter a confidencialidade de seus dados de acesso, quando houver conta de usuário;',
          'assumir responsabilidade pelos arquivos, imagens, projetos e conteúdos enviados.',
        ],
      },
      {
        title: '5. Propriedade intelectual',
        body: [
          'A marca Grupo Shiftcore, a marca VetorCAD, os softwares, códigos, interfaces, elementos visuais, textos, fluxos de produto, tecnologias e demais ativos digitais pertencem ao Grupo Shiftcore ou a seus licenciadores.',
          'Nenhum conteúdo das plataformas pode ser copiado, reproduzido, distribuído, modificado ou explorado comercialmente sem autorização prévia e expressa.',
        ],
      },
      {
        title: '6. Disponibilidade do serviço',
        body: [
          'O Grupo Shiftcore trabalha para manter seus serviços disponíveis, seguros e atualizados, mas não garante funcionamento contínuo, livre de interrupções ou erros.',
          'Podem ocorrer manutenções, atualizações, melhorias técnicas, ajustes de infraestrutura ou indisponibilidades temporárias necessárias para evolução dos produtos.',
        ],
      },
      {
        title: '7. Alterações dos termos',
        body: [
          'Estes Termos de Uso podem ser atualizados a qualquer momento para refletir melhorias nos produtos, mudanças operacionais, exigências legais ou novos recursos.',
          'A versão publicada nesta página será considerada a versão vigente.',
        ],
      },
      {
        title: '8. Contato',
        body: [
          'Em caso de dúvidas sobre estes Termos de Uso, o usuário pode entrar em contato pelo email contato@shiftcore.com.br.',
        ],
      },
    ],
  },
  '/politica-de-privacidade': {
    eyebrow: 'Privacidade e dados',
    title: 'Política de Privacidade',
    description:
      'Esta política explica como o Grupo Shiftcore trata dados relacionados aos seus sites, plataformas e produtos digitais, incluindo o VetorCAD.',
    updatedAt: 'Última atualização: agosto de 2026',
    sections: [
      {
        title: '1. Introdução',
        body: [
          'O Grupo Shiftcore valoriza a privacidade dos usuários e adota medidas para proteger os dados tratados em seus produtos digitais.',
          'Esta Política de Privacidade se aplica ao Grupo Shiftcore e ao VetorCAD, incluindo suas funcionalidades, páginas, fluxos de cadastro, processamento de arquivos e canais de atendimento.',
        ],
      },
      {
        title: '2. Dados coletados',
        body: [
          'Podemos coletar dados necessários para o funcionamento das plataformas, autenticação, suporte, segurança e melhoria contínua dos serviços.',
        ],
        groups: [
          {
            title: 'Dados de cadastro',
            items: ['nome;', 'email;', 'informações da conta.'],
          },
          {
            title: 'Dados coletados pelo formulário',
            items: ['nome;', 'email;', 'empresa;', 'assunto;', 'mensagem.'],
          },
          {
            title: 'Dados de uso',
            items: ['projetos criados;', 'arquivos enviados;', 'histórico de utilização.'],
          },
          {
            title: 'Dados técnicos',
            items: [
              'navegador;',
              'dispositivo;',
              'informações de acesso;',
              'endereço IP;',
              'user-agent/navegador.',
            ],
          },
        ],
      },
      {
        title: '3. Finalidade do tratamento',
        body: [
          'Os dados são utilizados para permitir a operação adequada dos produtos, melhorar a experiência do usuário e manter a segurança das plataformas.',
        ],
        items: [
          'funcionamento da plataforma;',
          'autenticação e gestão de conta;',
          'processamento dos arquivos enviados;',
          'melhoria dos serviços e recursos;',
          'suporte técnico e comunicação com o usuário;',
          'atendimento e resposta a mensagens enviadas pelo formulário;',
          'comunicação institucional, comercial ou técnica solicitada pelo usuário;',
          'prevenção de fraude, abuso ou uso indevido;',
          'segurança e prevenção de abuso nos canais de contato.',
        ],
      },
      {
        title: '4. Armazenamento',
        body: [
          'Os dados são armazenados em ambientes com medidas técnicas e organizacionais de segurança compatíveis com a natureza dos serviços prestados.',
          'O Grupo Shiftcore busca utilizar práticas adequadas de controle de acesso, proteção de infraestrutura e gestão segura das informações.',
        ],
      },
      {
        title: '5. Retenção dos dados',
        body: [
          'Os dados enviados pelo formulário de contato serão mantidos pelo tempo necessário para atendimento, comunicação, registro histórico da solicitação, cumprimento de obrigações legais e proteção dos interesses legítimos do Grupo Shiftcore.',
          'Quando os dados deixarem de ser necessários para essas finalidades, poderão ser eliminados, anonimizados ou mantidos apenas quando houver obrigação legal, regulatória ou necessidade de preservação de direitos.',
        ],
      },
      {
        title: '6. Compartilhamento',
        body: [
          'O Grupo Shiftcore não vende dados pessoais dos usuários.',
          'Alguns dados podem ser tratados por fornecedores necessários para viabilizar a operação dos serviços, como infraestrutura, pagamentos, autenticação, análise técnica, hospedagem e suporte.',
          'Quando houver compartilhamento operacional, ele será limitado ao necessário para a prestação dos serviços.',
        ],
      },
      {
        title: '7. Direitos do usuário',
        body: [
          'Nos termos da Lei Geral de Proteção de Dados (LGPD), o usuário pode solicitar informações relacionadas ao tratamento de seus dados pessoais.',
        ],
        items: [
          'acesso aos dados tratados;',
          'correção de dados incompletos, inexatos ou desatualizados;',
          'exclusão de dados, quando aplicável;',
          'informações sobre o tratamento e eventuais compartilhamentos;',
          'revogação de consentimento, quando o tratamento depender dele.',
        ],
      },
      {
        title: '8. Cookies',
        body: [
          'Atualmente, o site institucional do Grupo Shiftcore não utiliza cookies de análise, publicidade ou rastreamento de terceiros.',
          'Cookies necessários podem ser utilizados apenas quando indispensáveis para funcionamento técnico, segurança, navegação, preferências básicas ou recursos essenciais do site.',
          'Caso ferramentas de análise, marketing ou rastreamento sejam adicionadas futuramente, esta política será atualizada para informar categorias, finalidades e opções de gerenciamento aplicáveis.',
          'O usuário também pode gerenciar cookies diretamente nas configurações do navegador, ciente de que alguns recursos podem depender dessas tecnologias para funcionar corretamente.',
        ],
      },
      {
        title: '9. Contato',
        body: [
          'Para solicitações relacionadas à privacidade, proteção de dados ou exercício de direitos previstos na LGPD, entre em contato pelo email privacidade.gruposhiftcore@gmail.com.',
        ],
      },
    ],
  },
  '/politica-de-cookies': {
    eyebrow: 'Privacidade e transparência',
    title: 'Política de Cookies',
    description:
      'Esta política explica como o site institucional do Grupo Shiftcore trata cookies e tecnologias semelhantes.',
    updatedAt: 'Última atualização: agosto de 2026',
    sections: [
      {
        title: '1. Uso atual de cookies',
        body: [
          'Atualmente, o site institucional do Grupo Shiftcore não utiliza cookies de publicidade, pixels, analytics ou rastreamento comportamental.',
          'Também não foram implementadas ferramentas como pixels de marketing, tags de publicidade, plataformas externas de analytics ou tecnologias de perfilamento comportamental no site institucional.',
        ],
      },
      {
        title: '2. Cookies necessários',
        body: [
          'Cookies necessários são tecnologias usadas para permitir funcionamento técnico, segurança, navegação, preferências básicas ou recursos essenciais de um site.',
          'Caso algum recurso essencial venha a exigir cookies técnicos, esses cookies serão utilizados apenas para a finalidade necessária ao funcionamento do serviço.',
        ],
      },
      {
        title: '3. Ferramentas futuras',
        body: [
          'Se o Grupo Shiftcore adicionar futuramente ferramentas de análise, publicidade, medição de audiência ou rastreamento de terceiros, esta política será atualizada.',
          'Quando aplicável, serão informadas as categorias de cookies, finalidades, fornecedores envolvidos e opções de gerenciamento de consentimento.',
        ],
      },
      {
        title: '4. Gerenciamento pelo navegador',
        body: [
          'O usuário pode bloquear, remover ou gerenciar cookies diretamente nas configurações do navegador utilizado.',
          'A desativação de cookies necessários pode afetar o funcionamento de recursos técnicos ou preferências básicas do site.',
        ],
      },
      {
        title: '5. Contato',
        body: [
          'Em caso de dúvidas sobre cookies, privacidade ou tratamento de dados, entre em contato pelo email privacidade.gruposhiftcore@gmail.com.',
        ],
      },
    ],
  },
}

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    if (!elements.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.12,
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}

function usePageMotion() {
  useEffect(() => {
    let frame = 0

    function updateMotion() {
      if (frame) {
        return
      }

      frame = window.requestAnimationFrame(() => {
        const scrollableHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const progress = Math.min(1, window.scrollY / scrollableHeight)
        const heroScroll = Math.min(window.innerHeight, window.scrollY)

        document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4))
        document.documentElement.style.setProperty('--scroll-y', `${window.scrollY.toFixed(0)}px`)
        document.documentElement.style.setProperty('--hero-shift', `${(heroScroll * 0.035).toFixed(1)}px`)
        frame = 0
      })
    }

    updateMotion()
    window.addEventListener('scroll', updateMotion, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateMotion)
      if (frame) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [])
}

function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const { lang, setLang, t } = useLang()
  const current = languages.find((language) => language.code === lang) || languages[0]

  function handleSelect(language) {
    setLang(language.code)
    setIsOpen(false)
  }

  return (
    <div className={`language-shell technical-language ${isOpen ? 'is-open' : ''}`}>
      <button
        className="language-indicator"
        type="button"
        aria-expanded={isOpen}
        aria-controls="shiftcore-language-menu"
        aria-label={t('Selecionar idioma')}
        onClick={() => setIsOpen((currentState) => !currentState)}
      >
        <Flag code={current.flag} />
        <span>{current.short}</span>
        <i aria-hidden="true" />
      </button>

      {isOpen ? (
        <div className="language-menu technical-language-menu" id="shiftcore-language-menu" role="menu">
          <div className="language-menu-heading">
            <span>{t('Idioma do sistema')}</span>
            <small>Locale / 01</small>
          </div>
          {languages.map((language) => (
            <button
              className={language.code === lang ? 'is-active' : ''}
              type="button"
              role="menuitemradio"
              aria-checked={language.code === lang}
              key={language.code}
              onClick={() => handleSelect(language)}
            >
              <span className="language-name"><Flag code={language.flag} />{language.label}</span>
              {language.code === lang ? <small>{t('Ativo')}</small> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Header({ isHome = false }) {
  const { lang, t, tr } = useLang()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const localizedItems = [
    ...tr(searchItems).filter((item) => item.url !== '/blog'),
    { title: 'Blog', description: t('Artigos curtos sobre como os produtos da Shiftcore funcionam e as decisões técnicas por trás deles.'), url: '/blog', type: 'Blog' },
    ...posts.map((post) => ({ title: post[lang].title, description: post[lang].excerpt, url: `/blog/${post.slug}`, type: 'Blog' })),
  ]
  const searchResults = normalizedQuery
    ? localizedItems.filter((item) =>
        `${item.title} ${item.description} ${item.type}`.toLowerCase().includes(normalizedQuery),
      )
    : localizedItems.slice(0, 4)

  function handleSearchSubmit(event) {
    event.preventDefault()

    if (searchResults[0]) {
      window.location.href = searchResults[0].url
    }
  }

  return (
    <header className={`site-header ${isHome ? 'site-header-build' : ''}`}>
      <div className="top-bar" aria-label={t('Barra institucional')}>
        <div className="container top-bar-content">
          <a className="brand top-bar-brand" href="/#inicio" aria-label={t('Página inicial do Grupo Shiftcore')}>
            <span>Shiftcore</span>
            {isHome ? <small>Engineering<br />Software<br />Systems</small> : null}
          </a>

          <nav
            id="shiftcore-main-nav"
            className={`top-bar-nav ${isMenuOpen ? 'is-open' : ''}`}
            aria-label={t('Navegação institucional superior')}
            onClick={() => setIsMenuOpen(false)}
          >
            <a href="/#inicio">{t('Home')}</a>
            <a href="/#sobre">{t('Grupo')}</a>
            <a href="/solucoes">{t('Soluções')}</a>
            <a href="/jogos">{t('Jogos')}</a>
            <a href="/contato">{t('Contato')}</a>
          </nav>

          <div className="top-bar-actions">
            <button
              className="menu-toggle"
              type="button"
              aria-label={isMenuOpen ? t('Fechar menu') : t('Abrir menu')}
              aria-expanded={isMenuOpen}
              aria-controls="shiftcore-main-nav"
              onClick={() => setIsMenuOpen((currentState) => !currentState)}
            >
              <span aria-hidden="true" />
            </button>

            <div className={`search-shell ${isSearchOpen ? 'is-open' : ''}`}>
              <button
                className="top-search"
                type="button"
                aria-label={t('Abrir busca')}
                aria-expanded={isSearchOpen}
                onClick={() => setIsSearchOpen((currentState) => !currentState)}
              >
                <span aria-hidden="true" />
              </button>

              {isSearchOpen ? (
                <div className="search-panel">
                  <form className="search-form" onSubmit={handleSearchSubmit}>
                    <label htmlFor="site-search">{t('Buscar no site')}</label>
                    <input
                      id="site-search"
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder={t('Buscar páginas, produtos ou artigos')}
                      autoComplete="off"
                      autoFocus
                    />
                  </form>

                  <div className="search-results" aria-live="polite">
                    {searchResults.length ? (
                      searchResults.map((item) => (
                        <a href={item.url} key={`${item.type}-${item.title}`}>
                          <span>{item.type}</span>
                          <strong>{item.title}</strong>
                          <small>{item.description}</small>
                        </a>
                      ))
                    ) : (
                      <p>{t('Nenhum resultado encontrado.')}</p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            <LanguageSelector />
          </div>
        </div>
      </div>
    </header>
  )
}

function CADConstructionAnimation() {
  return (
    <svg className="cad-construction-animation" viewBox="0 0 1000 620" role="presentation">
        <g className="build-grid-lines">
          <path d="M70 60V560M215 60V560M360 60V560M505 60V560M650 60V560M795 60V560M930 60V560" />
          <path d="M42 110H958M42 230H958M42 350H958M42 470H958" />
        </g>
        <g className="cad-axis-lines">
          <path d="M94 520H930" />
          <path d="M94 520V76" />
        </g>
        <g className="build-geometry">
          <path className="system-stroke system-stroke-a" d="M138 442H252V352H374V238H506" />
          <path className="system-stroke system-stroke-b" d="M506 238H646V330H770V184H912" />
          <path className="system-stroke system-stroke-c" d="M252 352L374 442H646L770 330" />
          <path className="system-stroke system-stroke-d" d="M374 238V142H646V238" />
          <path className="system-stroke system-stroke-e" d="M428 442V352H586V442M506 238V352" />
          <circle className="cad-radius system-stroke system-stroke-f" cx="506" cy="352" r="46" />
          <circle className="system-node node-a" cx="138" cy="442" r="7" />
          <circle className="system-node node-b" cx="374" cy="238" r="7" />
          <circle className="system-node node-c" cx="506" cy="238" r="7" />
          <circle className="system-node node-d" cx="646" cy="330" r="7" />
          <circle className="system-node node-e" cx="770" cy="330" r="7" />
          <circle className="system-node node-f" cx="912" cy="184" r="7" />
        </g>
        <g className="build-measurements">
          <path d="M138 478V504M138 492H374M374 478V504" />
          <path d="M870 184H940M928 184V330M870 330H940" />
          <path d="M374 116V152M374 128H646M646 116V152" />
        </g>
        <g className="cad-center-mark">
          <path d="M488 352H524M506 334V370" />
        </g>
      </svg>
  )
}

function SystemLabels({ variant }) {
  return (
    <div className={`system-labels system-labels-${variant}`}>
      <dl className="system-identity">
        <div><dt>System</dt><dd>Shiftcore</dd></div>
        <div><dt>Project</dt><dd>{variant === 'hero' ? 'VetorCAD' : 'Build process'}</dd></div>
        <div><dt>State</dt><dd>Processing</dd></div>
      </dl>
      <div className="system-coordinates">
        <span>X: 1280.00</span>
        <span>Y: 720.00</span>
        <span>Z: 0.00</span>
      </div>
      <span className="system-revision">REV 01.06 / SC-BUILD</span>
    </div>
  )
}

function VectorCADReveal() {
  const { t } = useLang()
  return (
    <div className="vectorcad-reveal">
      <span>{t('Saída do sistema')}</span>
      <strong>VetorCAD</strong>
      <small>{t('Produto 01 / pronto')}</small>
    </div>
  )
}

function TechnicalCanvas({ variant = 'hero' }) {
  return (
    <div className={`technical-canvas build-system-canvas build-system-canvas-${variant}`} aria-hidden="true">
      <CADConstructionAnimation />
      <SystemLabels variant={variant} />
      {variant === 'hero' ? <VectorCADReveal /> : null}
      <div className="canvas-build-progress"><span /></div>
    </div>
  )
}

function BlueprintMetadata() {
  return (
    <div className="blueprint-metadata" aria-hidden="true">
      <div className="blueprint-project">
        <span>Project: VetorCAD</span>
        <span>Type: Engineering software</span>
        <span>Scale: 1:100</span>
      </div>
      <span className="blueprint-signature">Designed, engineered<br />and evolved by Shiftcore.</span>
    </div>
  )
}

// Céu de acordo com o horário local de quem acessa: sol de dia, lua e estrelas à noite.
function getSkyPhase(date) {
  // ?hora=14 (ou 14.5) permite visualizar o céu em outro horário, útil para testes.
  const forced = Number(new URLSearchParams(window.location.search).get('hora'))
  const hasForced = new URLSearchParams(window.location.search).has('hora') && forced >= 0 && forced < 24
  const hour = hasForced ? forced : date.getHours() + date.getMinutes() / 60
  const isSun = hour >= 5.5 && hour < 18.5
  const progress = isSun
    ? (hour - 5.5) / 13
    : ((hour >= 18.5 ? hour - 18.5 : hour + 5.5)) / 11

  let mode = 'night'
  if (hour >= 6.5 && hour < 17.5) {
    mode = 'day'
  } else if ((hour >= 5 && hour < 6.5) || (hour >= 17.5 && hour < 19)) {
    mode = 'dusk'
  }

  const x = 790 + 430 * progress
  const y = 470 - 250 * Math.sin(Math.PI * progress)
  return { mode, isSun, x: Math.round(x), y: Math.round(y) }
}

function useSkyPhase() {
  const [phase, setPhase] = useState(() => getSkyPhase(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setPhase(getSkyPhase(new Date())), 60000)
    return () => window.clearInterval(timer)
  }, [])

  return phase
}

// Estrelas em posições fixas (pseudoaleatórias determinísticas) para não mudar a cada render.
const skyStars = Array.from({ length: 46 }, (_, index) => {
  const seed = (index + 1) * 9301 + 49297
  const a = (seed * 233280) % 1000
  const b = (seed * 7919) % 1000
  return { x: 40 + (a / 1000) * 1520, y: 30 + (b / 1000) * 470, r: 0.8 + ((a + b) % 3) * 0.5, delay: ((a % 40) / 10).toFixed(1) }
})

function railPath(from, to, y, step) {
  let d = `M${from} ${y}H${to}`
  for (let x = from; x <= to; x += step) {
    d += ` M${x} ${y}V${y + 14}`
  }
  return d
}

// Onda senoidal repetitiva: o conjunto desliza na horizontal para parecer mar em movimento.
function seaWave(y, amplitude, length, width) {
  let d = `M0 ${y}`
  for (let x = 0; x < width; x += length) {
    d += ` q${length / 4} ${-amplitude} ${length / 2} 0 t${length / 2} 0`
  }
  return d
}

function BlueprintHeroScene() {
  const sceneRef = useRef(null)
  const sky = useSkyPhase()

  // Parallax suave: o casco acompanha levemente o mouse.
  useEffect(() => {
    const scene = sceneRef.current
    const hero = scene?.parentElement
    if (!scene || !hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    function onMove(event) {
      const rect = hero.getBoundingClientRect()
      scene.style.setProperty('--px', (((event.clientX - rect.left) / rect.width) - 0.5).toFixed(3))
      scene.style.setProperty('--py', (((event.clientY - rect.top) / rect.height) - 0.5).toFixed(3))
    }

    hero.addEventListener('pointermove', onMove)
    return () => hero.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div className="blueprint-hero-scene" aria-hidden="true" ref={sceneRef} data-time={sky.mode}>
      <svg className="blueprint-drawing" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="technical-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0V64" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop className="sky-stop-top" offset="0" />
            <stop className="sky-stop-bottom" offset="1" />
          </linearGradient>
          <radialGradient id="sun-core" cx="42%" cy="40%" r="65%">
            <stop offset="0" stopColor="#fff6c9" />
            <stop offset="0.6" stopColor="#ffc247" />
            <stop offset="1" stopColor="#ff8a1f" />
          </radialGradient>
          <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffd37a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff9a3d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moon-core" cx="40%" cy="38%" r="70%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#b9cdf0" />
          </radialGradient>
          <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#9fc2ff" stopOpacity="0.4" />
            <stop offset="1" stopColor="#5890ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sea-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d5fd6" stopOpacity="0.38" />
            <stop offset="0.5" stopColor="#0d2b66" stopOpacity="0.22" />
            <stop offset="1" stopColor="#050912" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sea-mask-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="sea-fade" maskUnits="userSpaceOnUse" x="0" y="740" width="1600" height="260">
            <rect x="0" y="740" width="1600" height="260" fill="url(#sea-mask-grad)" />
          </mask>
          <radialGradient id="hull-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#4d7cfe" stopOpacity="0.55" />
            <stop offset="1" stopColor="#4d7cfe" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hull-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb0ff" stopOpacity="0.2" />
            <stop offset="1" stopColor="#4d7cfe" stopOpacity="0.03" />
          </linearGradient>
          <radialGradient id="window-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffd08a" stopOpacity="1" />
            <stop offset="0.45" stopColor="#ff9a3d" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
          </radialGradient>
          <filter id="active-node" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect className="sky-tint" width="1600" height="748" fill="url(#sky-grad)" />
        <rect className="blueprint-grid" width="1600" height="1000" fill="url(#technical-grid)" />
        <g className="sky-stars">
          {skyStars.map((star, index) => (
            <circle key={index} cx={star.x} cy={star.y} r={star.r} style={{ animationDelay: `${star.delay}s` }} />
          ))}
        </g>
        <g className="sky-clouds">
          <path className="cloud cloud-a" d="M0 46q0-34 38-34 14-26 52-18 40-12 56 22 34-4 34 30z" />
          <path className="cloud cloud-b" d="M0 36q0-26 30-26 11-20 41-14 31-9 44 17 27-3 27 23z" />
        </g>
        <g className="celestial" style={{ transform: `translate(${sky.x}px, ${sky.y}px)` }}>
          {sky.isSun ? (
            <g className="sun">
              <circle r="150" fill="url(#sun-glow)" />
              <g className="sun-rays">
                {Array.from({ length: 16 }, (_, index) => (
                  <path key={index} d="M0 -66V-88" transform={`rotate(${index * 22.5})`} />
                ))}
              </g>
              <circle r="46" fill="url(#sun-core)" />
              <circle r="46" className="celestial-ring" />
            </g>
          ) : (
            <g className="moon">
              <circle r="130" fill="url(#moon-glow)" />
              <circle r="40" fill="url(#moon-core)" />
              <circle cx="-12" cy="-8" r="7" className="crater" />
              <circle cx="14" cy="10" r="9" className="crater" />
              <circle cx="4" cy="-20" r="4.5" className="crater" />
              <circle cx="-18" cy="16" r="4" className="crater" />
              <circle r="40" className="celestial-ring" />
            </g>
          )}
        </g>
        <ellipse className="hull-halo" cx="780" cy="690" rx="600" ry="130" fill="url(#hull-glow)" />
        <g className="sea">
          <rect className="sea-body" x="0" y="748" width="1600" height="260" fill="url(#sea-fill)" />
          <g className="sea-reflection" mask="url(#sea-fade)">
            <path d="M300 820H1120Q1195 820 1255 748H362Q318 748 300 820Z" fill="url(#hull-fill)" stroke="rgba(190,210,238,0.5)" strokeWidth="1" />
            <path d="M430 820L476 896H830L890 820 M500 896L532 966H772L806 896" stroke="rgba(190,210,238,0.35)" strokeWidth="1" />
          </g>
          <g className="sea-glints">
            <path d="M560 770H600 M612 780H652 M668 770H708 M590 792H636 M650 804H690" />
          </g>
          <g className="sea-wake">
            <path d="M300 756H60" />
            <path d="M330 770H140" />
            <path d="M1255 752q26-10 50 0 M1262 764q22-8 44 0" />
          </g>
          <g className="sea-waves">
            <path className="wave wave-back" d={seaWave(776, 6, 160, 3200)} />
            <path className="wave wave-mid" d={seaWave(806, 9, 220, 3200)} />
            <path className="wave wave-front" d={seaWave(846, 12, 300, 3200)} />
            <path className="wave wave-front wave-low" d={seaWave(900, 14, 380, 3200)} />
          </g>
        </g>
        <g className="blueprint-geometry blueprint-geometry-construction">
          <path className="construction-line arc" d="M300 676A560 560 0 0 1 1220 560" />
          <path className="construction-line axis" d="M660 300V790 M240 676H1300" />
          <path className="construction-line" d="M300 748H1300 M430 600H900 M500 530H800 M560 465H760" />
          <path className="construction-line centerline" d="M200 790H1400 M660 330V800" />
        </g>
        <g className="blueprint-geometry blueprint-geometry-secondary">
          <path className="vessel-detail" pathLength="1" d="M330 735H1236 M318 706H1150 M345 722H1210" />
          <path className="vessel-detail" pathLength="1" d="M380 676V748 M450 676V748 M520 676V748 M590 676V748 M660 676V748 M730 676V748 M800 676V748 M870 676V748 M940 676V748 M1010 676V748 M1080 676V748 M1150 676V744" />
          <path className="vessel-detail" pathLength="1" d="M470 640H850 M486 620H836 M520 580H790 M540 560H772" />
          <path className="vessel-detail" pathLength="1" d="M540 600V676 M600 600V676 M660 600V676 M720 600V676 M780 600V676" />
          <path className="vessel-detail" pathLength="1" d="M560 530V600 M610 530V600 M660 530V600 M710 530V600 M760 530V600" />
          <path className="vessel-detail" pathLength="1" d="M1000 540V596 M1060 560V596" />
          <path className="vessel-detail" pathLength="1" d="M330 676V610 M330 610H420 M420 610V676 M345 610V560 M345 560H405" />
          <path className="vessel-detail" pathLength="1" d={railPath(430, 1110, 662, 20)} />
          <path className="vessel-detail" pathLength="1" d="M1130 690H1215 M1150 706H1230" />
        </g>
        <g className="blueprint-geometry blueprint-geometry-primary">
          <path className="vessel-outline" pathLength="1" d="M300 676H1120Q1195 676 1255 748H362Q318 748 300 676Z" />
          <path className="vessel-outline" pathLength="1" d="M430 676L476 600H830L890 676" />
          <path className="vessel-outline" pathLength="1" d="M500 600L532 530H772L806 600" />
          <path className="vessel-outline" pathLength="1" d="M560 530L586 465H736L762 530" />
          <path className="vessel-outline" pathLength="1" d="M632 465A28 28 0 0 1 688 465" />
          <path className="vessel-outline" pathLength="1" d="M796 600V548H852V600 M792 548L806 516H842L856 548" />
          <path className="vessel-outline light" pathLength="1" d="M660 437V330 M628 392H692 M652 330H668" />
          <path className="vessel-outline light radar-bar" pathLength="1" d="M638 358H682" />
          <path className="vessel-outline light" pathLength="1" d="M1000 596V540 M1000 540L1118 590 M1118 590V676" />
          <path className="vessel-outline light" pathLength="1" d="M330 676V560H345 M420 676V610H330" />
          <path className="vessel-outline light" pathLength="1" d="M586 500H736 M586 514H736" />
        </g>
        <g className="ship-cargo">
          <rect className="box box-a" x="922" y="648" width="48" height="28" />
          <rect className="box box-b" x="972" y="648" width="48" height="28" />
          <rect className="box box-c" x="1022" y="648" width="48" height="28" />
          <rect className="box box-b" x="930" y="620" width="48" height="28" />
          <rect className="box box-a" x="980" y="620" width="48" height="28" />
        </g>
        <g className="ship-lights">
          <circle cx="604" cy="507" r="15" fill="url(#window-glow)" />
          <circle cx="634" cy="507" r="15" fill="url(#window-glow)" />
          <circle cx="664" cy="507" r="15" fill="url(#window-glow)" />
          <circle cx="694" cy="507" r="15" fill="url(#window-glow)" />
          <circle cx="724" cy="507" r="15" fill="url(#window-glow)" />
          <circle className="beacon" cx="660" cy="330" r="9" />
          <circle className="nav-light nav-green" cx="1200" cy="682" r="4.5" />
          <circle className="nav-light nav-red" cx="306" cy="668" r="4.5" />
          <path className="engine-glow" d="M310 748H560" />
          <g className="smoke">
            <circle cx="824" cy="506" r="9" />
            <circle cx="824" cy="506" r="9" />
            <circle cx="824" cy="506" r="9" />
          </g>
        </g>
        <g className="blueprint-dimensions">
          <path d="M300 760H1255 M300 760V790 M520 760V790 M860 760V790 M1060 760V790 M1255 760V790" />
          <path d="M300 776H1255 M290 784L300 768 M1245 784L1255 768" />
          <path d="M240 676V748 M230 676H250 M230 748H250" />
          <path d="M1325 330V748 M1315 330H1335 M1315 748H1335" />
        </g>
        <g className="blueprint-labels">
          <text x="408" y="800">3200</text><text x="660" y="800">6800</text><text x="930" y="800">2400</text><text x="1110" y="800">3100</text>
          <text x="150" y="716">1900</text><text x="1340" y="550">11200</text>
          <text x="300" y="540">AFT_01</text><text x="470" y="440">BRIDGE</text><text x="772" y="440">RADAR</text><text x="1008" y="520">CRANE</text>
          <text x="850" y="660">FRAME_04</text>
        </g>
      </svg>
      <span className="blueprint-scan-line" />
      <span className="blueprint-origin" />
      <BlueprintMetadata />
    </div>
  )
}

function BuildHero() {
  const { t } = useLang()
  return (
    <section className="build-hero blueprint-hero build-scene" id="inicio" data-stage="00">
      <BlueprintHeroScene />
      <NetworkCanvas />

      <div className="container blueprint-hero-interface">
        <div className="blueprint-hero-copy" data-reveal>
          <span>Grupo Shiftcore</span>
          <h1>{t('Engenharia que se transforma em software proprietário.')}</h1>
          <p>{t('VetorCAD e Metro Crime VI são os primeiros produtos construídos por esse sistema.')}</p>
          <div className="hero-actions">
            <a className="hero-action hero-action-primary" href="#produtos">{t('Conhecer o portfólio')}</a>
            <a className="hero-action" href="/contato">{t('Falar com a Shiftcore')}</a>
          </div>
        </div>

        <div className="blueprint-outputs" data-reveal>
          <a className="blueprint-output" href="#vectorcad">
            <span>{t('Saída do sistema')}</span>
            <strong>VetorCAD</strong>
            <small>{t('Produto 01 / em operação')}</small>
          </a>
          <a className="blueprint-output blueprint-output-pink" href="#metro-crime">
            <span>{t('Saída do sistema')}</span>
            <strong>Metro Crime VI</strong>
            <small>{t('Produto 02 / jogável')}</small>
          </a>
        </div>

        <div className="blueprint-hero-status" aria-label={t('Status do sistema')}>
          <span>System: Shiftcore</span>
          <span>Build: Active</span>
          <span>SC / 2026</span>
        </div>
      </div>
    </section>
  )
}

function ShiftcoreManifesto() {
  const { t } = useLang()
  return (
    <section className="build-manifesto build-scene" id="sobre" data-stage="01">
      <div className="container build-manifesto-layout">
        <div className="build-scene-index" data-reveal>
          <span>01</span>
          <small>{t('Dentro da Shiftcore')}</small>
        </div>

        <div className="build-manifesto-copy" data-reveal>
          <p className="build-overline">{t('Não entregamos discurso sobre tecnologia.')}</p>
          <h2>{t('Transformamos conhecimento técnico em ferramentas que entram em operação.')}</h2>
        </div>

        <div className="manifesto-system" data-reveal aria-label={t('Filosofia de construção da Shiftcore')}>
          {manifestoPhases.map((phase, index) => (
            <div className="manifesto-phase" key={phase}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{t(phase)}</strong>
            </div>
          ))}
        </div>

        <p className="build-manifesto-note" data-reveal>
          {t('A Shiftcore existe para projetar software próprio com precisão de engenharia, visão de produto e capacidade de evolução contínua.')}
        </p>
      </div>
    </section>
  )
}

function EngineeringTimeline() {
  const { t, tr } = useLang()
  return (
    <section className="engineering-timeline build-scene" id="construimos" data-stage="02">
      <div className="container">
        <div className="build-section-heading" data-reveal>
          <div className="build-scene-index">
            <span>02</span>
            <small>Build System</small>
          </div>
          <h2>{t('Um produto não começa na interface.')}</h2>
          <p>{t('Ele começa na leitura correta do problema e avança por um sistema disciplinado.')}</p>
        </div>

        <ol className="engineering-sequence">
          {tr(buildStages).map((stage, index) => (
            <li key={stage.id} data-reveal style={{ '--sequence-index': index }}>
              <div className="sequence-marker">
                <span>{stage.id}</span>
                <i />
              </div>
              <small>{stage.code}</small>
              <strong>{stage.title}</strong>
              <p>{stage.detail}</p>
            </li>
          ))}
        </ol>

        <div className="timeline-geometry" data-reveal>
          <TechnicalCanvas variant="process" />
          <div className="timeline-readout">
            <span>{t('Entrada')}</span>
            <strong>{t('Problema técnico')}</strong>
          </div>
          <div className="timeline-readout timeline-readout-output">
            <span>{t('Saída')}</span>
            <strong>{t('Produto em operação')}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

function VetorCADShowcase() {
  const { t } = useLang()
  return (
    <section className="vector-build-showcase build-scene" id="vectorcad" data-stage="04">
      <div className="container">
        <div className="vector-build-intro" data-reveal>
          <div className="build-scene-index">
            <span>04</span>
            <small>{t('Engenharia materializada')}</small>
          </div>
          <h2>{t('Este é o resultado da nossa engenharia.')}</h2>
          <p>
            {t('O VetorCAD transforma imagens e referências técnicas em vetores CAD, arquivos DXF, SVG e modelos 3D dentro de um fluxo profissional.')}
          </p>
        </div>

        <div className="vector-product-stage" data-reveal>
          <div className="vector-stage-bar">
            <div>
              <span className="stage-state" />
              <strong>VetorCAD</strong>
            </div>
            <span>{t('Produto Shiftcore / Em operação')}</span>
          </div>

          <div className="vector-stage-screen">
            <img src={vectorCadProduct} alt={t('Demonstração real do VetorCAD em um fluxo técnico de vetorização CAD')} />
            <span className="vector-crosshair crosshair-a" aria-hidden="true" />
            <span className="vector-crosshair crosshair-b" aria-hidden="true" />
            <span className="vector-dimension dimension-x">1280 / viewport</span>
            <span className="vector-dimension dimension-y">760 / system</span>
          </div>

          <div className="vector-stage-readout">
            <span>{t('Imagem → geometria')}</span>
            <span>{t('Vetor → DXF / SVG')}</span>
            <span>{t('Geometria → modelo 3D')}</span>
          </div>
        </div>

        <div className="vector-build-footer" data-reveal>
          <div>
            <span>{t('Primeiro produto proprietário')}</span>
            <strong>VetorCAD</strong>
          </div>
          <ul className="vector-capability-list">
            {vectorCadFeatures.map((feature) => (
              <li key={feature}>{t(feature)}</li>
            ))}
          </ul>
          <a
            className="build-link build-link-external"
            href="https://vetorcad.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('Abrir VetorCAD')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

// Mostra um clipe curto em loop quando o produto tem vídeo; cai para a imagem estática
// para quem prefere menos movimento.
function ProductMedia({ product, alt }) {
  const reduced = usePrefersReducedMotion()

  if (product.video && !reduced) {
    return (
      <video
        src={product.video}
        poster={product.poster || product.image}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
      />
    )
  }

  return <img src={product.image} alt={alt || ''} loading="lazy" decoding="async" />
}

function ProductCard({ product, index = 0 }) {
  const { t } = useLang()
  return (
    <article
      className={`product-card product-card-${product.accent}`}
      id={product.id}
      data-reveal
      style={{ '--sequence-index': index }}
    >
      {product.image ? (
        <div className="product-card-media">
          <ProductMedia product={product} alt={product.imageAlt || ''} />
        </div>
      ) : (
        <div className="product-card-media product-card-art" aria-hidden="true">
          <span>{product.initials}</span>
        </div>
      )}
      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.code}</span>
          <span className={`product-status ${product.href || product.noLinkLabel ? '' : 'is-soon'}`}><i aria-hidden="true" />{product.status}</span>
        </div>
        <h3>{product.name}</h3>
        <small>{product.category}</small>
        <p>{product.description}</p>
        <ul className="product-tags">
          {product.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="product-card-actions">
          {product.href ? (
            <a
              className="product-cta"
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${product.cta} (abre em nova aba)`}
            >
              {product.cta} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="product-cta product-cta-disabled">{product.noLinkLabel || t('Em breve')}</span>
          )}
          {product.anchor ? <a className="product-more" href={product.anchor}>{t('Ver detalhes')}</a> : null}
        </div>
      </div>
    </article>
  )
}

function ProductAbout({ product }) {
  const { t } = useLang()
  const nerd = nerdFacts[product.name]
  if (!product.about) {
    return null
  }

  return (
    <aside className={`product-about product-card-${product.accent}`} aria-label={`${t('Sobre')} ${product.name}`} data-reveal>
      <span className="product-about-label">{t('Sobre o projeto')}</span>
      <h3>{t('O que é o')} {product.name}</h3>
      <p className="product-about-lead">{product.about.lead}</p>

      <div className="product-about-block">
        <span>{t('Para quem é')}</span>
        <p>{product.about.audience}</p>
      </div>

      <div className="product-about-block">
        <span>{t('O que ele faz')}</span>
        <ul>
          {product.about.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>

      {nerd ? (
        <div className="product-about-block product-nerd">
          <span>{t('Curiosidade nerd')}</span>
          <ul className="product-stack" aria-label={t('Feito com')}>
            {nerd.languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
          <p>{t(nerd.fact)}</p>
        </div>
      ) : null}
    </aside>
  )
}

const catalogPages = {
  '/solucoes': {
    eyebrow: 'Soluções',
    title: 'Software que resolve problemas reais.',
    description:
      'Ferramentas de engenharia, gestão, finanças e análise criadas pela Shiftcore. Cada solução nasce de um problema concreto e evolui com uso real.',
    items: solutions,
    groups: solutionGroups,
    other: { label: 'Ver jogos', href: '/jogos' },
  },
  '/jogos': {
    eyebrow: 'Jogos',
    title: 'Mundos construídos com a mesma engenharia.',
    description:
      'Jogos autorais da Shiftcore, feitos para rodar direto no navegador e no celular, sem complicação.',
    items: games,
    other: { label: 'Ver soluções', href: '/solucoes' },
  },
}

function CatalogPage({ page: rawPage }) {
  const { t, tr } = useLang()
  const page = tr(rawPage)
  return (
    <section className="catalog-page">
      <div className="technical-grid" aria-hidden="true" />
      <div className="container catalog-layout">
        <div className="catalog-hero" data-reveal>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>

        {page.groups ? (
          <>
            <nav className="catalog-tabs" aria-label={t('Áreas')}>
              {page.groups.map((group) => (
                <a href={`#${group.id}`} key={group.id}>{group.label}</a>
              ))}
            </nav>

            {page.groups.map((group) => (
              <section className="catalog-group" id={group.id} key={group.id} data-reveal>
                <div className="catalog-group-head">
                  <h2>{group.label}</h2>
                  <p>{group.text}</p>
                </div>
                <div className="product-entries">
                  {group.ids
                    .map((id) => page.items.find((item) => item.id === id))
                    .filter(Boolean)
                    .map((product, index) => (
                      <div className="product-entry" key={product.id}>
                        <ProductCard product={product} index={index} />
                        <ProductAbout product={product} />
                      </div>
                    ))}
                </div>
              </section>
            ))}
          </>
        ) : (
          <div className="product-entries catalog-entries">
            {page.items.map((product, index) => (
              <div className="product-entry" key={product.id}>
                <ProductCard product={product} index={index} />
                <ProductAbout product={product} />
              </div>
            ))}
          </div>
        )}

        <div className="catalog-footer" data-reveal>
          <a className="build-link" href="/contato">{t('Falar com a Shiftcore')} <span aria-hidden="true">→</span></a>
          <a className="product-more" href={page.other.href}>{page.other.label}</a>
        </div>
      </div>
    </section>
  )
}

function TechPulse() {
  const { t } = useLang()
  const stack = [...new Set(Object.values(nerdFacts).flatMap((item) => item.languages))]
  const stats = [
    { value: solutions.length + games.length, label: t('Produtos') },
    { value: solutions.length, label: t('Soluções') },
    { value: games.length, label: t('Jogos') },
    { value: languages.length, label: t('Idiomas') },
  ]

  return (
    <section className="tech-pulse" aria-label={t('Shiftcore em números')}>
      <div className="container">
        <ul className="tech-stats">
          {stats.map((stat) => (
            <li className="tech-stat" key={stat.label}>
              <strong><CountUp to={stat.value} /></strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="tech-marquee" aria-label={t('Tecnologias que usamos')}>
        <ul className="tech-marquee-track">
          {[...stack, ...stack].map((name, index) => (
            <li key={`${name}-${index}`} aria-hidden={index >= stack.length ? 'true' : undefined}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProductsOverview() {
  const { t, tr } = useLang()
  const solutionsT = tr(solutions)
  const gamesT = tr(games)
  const groupsT = tr(solutionGroups)
  const groups = [
    {
      key: 'solucoes',
      label: t('Soluções'),
      title: t('Para trabalhar melhor'),
      text: t('Engenharia, gestão, finanças e análise esportiva em software próprio.'),
      items: solutionsT,
      href: '/solucoes',
      cta: t('Ver todas as soluções'),
      accent: 'blue',
    },
    {
      key: 'jogos',
      label: t('Jogos'),
      title: t('Para jogar'),
      text: t('Jogos autorais que rodam no navegador e no celular.'),
      items: gamesT,
      href: '/jogos',
      cta: t('Ver todos os jogos'),
      accent: 'pink',
    },
  ]

  return (
    <section className="products-overview build-scene" id="produtos" data-stage="03">
      <div className="container">
        <div className="build-section-heading" data-reveal>
          <div className="build-scene-index">
            <span>03</span>
            <small>{t('Portfólio')}</small>
          </div>
          <h2>{t('Soluções e jogos com o mesmo padrão de engenharia.')}</h2>
          <p>
            {t('A Shiftcore cria software próprio, de ferramentas profissionais a experiências de entretenimento, com a mesma disciplina de produto.')}
          </p>
        </div>

        <div className="category-grid">
          {groups.map((group, index) => (
            <article
              className={`category-card product-card-${group.accent}`}
              key={group.key}
              data-reveal
              style={{ '--sequence-index': index }}
            >
              <span className="category-label">{group.label}</span>
              <h3>{group.title}</h3>
              <p>{group.text}</p>
              <ul className="category-list">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a href={`${group.href}#${item.id}`}>
                      <strong>{item.name}</strong>
                      <small>{groupsT.find((g) => g.ids.includes(item.id))?.label || item.category}</small>
                      <span className={`category-state ${item.href || item.noLinkLabel ? '' : 'is-soon'}`}>{item.status}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="product-cta" href={group.href}>
                {group.cta} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function MetroCrimeShowcase() {
  const { t, tr } = useLang()
  const product = tr(products[1])
  const highlights = tr(metroCrimeHighlights)

  return (
    <section className="metro-showcase build-scene" id="metro-crime" data-stage="05">
      <div className="container">
        <div className="vector-build-intro" data-reveal>
          <div className="build-scene-index">
            <span>05</span>
            <small>{t('Entretenimento')}</small>
          </div>
          <h2>{t('Uma cidade inteira, construída com a mesma engenharia.')}</h2>
          <p>
            {t('Metro Crime VI é um jogo de ação em mundo aberto 2.5D que roda direto no navegador, sem instalação, e também pode ser instalado como app no celular ou no PC.')}
          </p>
        </div>

        <div className="metro-stage" data-reveal>
          <div className="metro-stage-bar">
            <div>
              <img className="metro-icon" src={metroCrimeIcon} alt="" width="28" height="28" loading="lazy" />
              <strong>Metro Crime VI</strong>
            </div>
            <span>{t('Produto Shiftcore / Edição Definitiva')}</span>
          </div>
          <div className="metro-stage-screen">
            <ProductMedia product={product} alt={product.imageAlt} />
          </div>
        </div>

        <ul className="metro-highlights" data-reveal>
          {highlights.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="vector-build-footer metro-footer" data-reveal>
          <div>
            <span>{t('Segundo produto proprietário')}</span>
            <strong>Metro Crime VI</strong>
          </div>
          <p className="metro-install-note">
            {t('Abra o link no Chrome ou Edge e toque em')} <b>{t('Baixar o app')}</b>. {t('No iPhone, use Compartilhar → Adicionar à Tela de Início.')}
          </p>
          <a className="build-link build-link-external" href={product.href} target="_blank" rel="noopener noreferrer">
            {t('Jogar agora')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function FutureArchitecture() {
  const { t } = useLang()
  return (
    <section className="build-future build-scene" id="futuro" data-stage="06">
      <div className="container build-future-layout">
        <div className="build-section-heading" data-reveal>
          <div className="build-scene-index">
            <span>06</span>
            <small>{t('Arquitetura futura')}</small>
          </div>
          <h2>{t('Um núcleo criado para continuar construindo.')}</h2>
          <p>
            {t('VetorCAD e Metro Crime VI inauguram uma arquitetura de produto preparada para receber novas tecnologias quando elas estiverem prontas.')}
          </p>
        </div>

        <div className="future-system-map" data-reveal aria-label={t('Arquitetura de produtos do Grupo Shiftcore')}>
          <div className="future-system-node future-system-core">
            <span>Core</span>
            <strong>Grupo Shiftcore</strong>
            <small>{t('Engenharia / arquitetura / evolução')}</small>
          </div>
          <div className="future-system-path" aria-hidden="true"><i /><i /><i /></div>
          <div className="future-system-node future-system-product">
            <span>{t('Produto 01')}</span>
            <strong>VetorCAD</strong>
            <small>{t('Ativo / em operação')}</small>
          </div>
          <div className="future-system-path" aria-hidden="true"><i /><i /><i /></div>
          <div className="future-system-node future-system-product future-system-product-pink">
            <span>{t('Produto 02')}</span>
            <strong>Metro Crime VI</strong>
            <small>{t('Ativo / jogável')}</small>
          </div>
          <div className="future-system-path future-system-path-open" aria-hidden="true"><i /><i /><i /></div>
          <div className="future-system-node future-system-open">
            <span>{t('Extensão')}</span>
            <strong>{t('Próximas tecnologias')}</strong>
            <small>{t('Arquitetura disponível')}</small>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const { t } = useLang()
  return (
    <section className="build-contact build-scene" data-stage="05">
      <div className="container build-contact-layout" data-reveal>
        <div className="build-contact-endpoint" aria-hidden="true">
          <span />
          <i />
        </div>
        <span className="build-overline">{t('Fim da linha / início da conversa')}</span>
        <h2>{t('Projetos sérios começam com uma conversa clara.')}</h2>
        <p>{t('Parcerias, tecnologia proprietária e oportunidades para construir produtos digitais.')}</p>
        <a className="build-link" href="/contato">
          {t('Falar com a Shiftcore')} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}

function LegalSection({ section }) {
  return (
    <article className="legal-card" data-reveal>
      <h2>{section.title}</h2>

      {section.body?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {section.items ? (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      {section.groups?.map((group) => (
        <div className="legal-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  )
}

function LegalPage({ page: rawPage }) {
  const { tr } = useLang()
  const page = tr(rawPage)
  return (
    <section className="legal-page">
      <div className="technical-grid" aria-hidden="true" />

      <div className="container legal-layout">
        <div className="legal-hero" data-reveal>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <small>{page.updatedAt}</small>
        </div>

        <div className="legal-content">
          {page.sections.map((section) => (
            <LegalSection section={section} key={section.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function formatDate(date, lang) {
  const locale = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' }[lang] || 'pt-BR'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}

const productLinks = {
  VetorCAD: { href: 'https://vetorcad.com.br', label: 'Abrir VetorCAD' },
  'Metro Crime VI': { href: 'https://fer23d.github.io/metro-crime-vi/', label: 'Jogar agora' },
}

function BlogIndexPage() {
  const { lang, t } = useLang()

  return (
    <section className="catalog-page blog-page">
      <div className="technical-grid" aria-hidden="true" />
      <div className="container catalog-layout">
        <div className="catalog-hero" data-reveal>
          <span className="eyebrow">Blog</span>
          <h1>{t('Bastidores e aprendizados da nossa engenharia.')}</h1>
          <p>{t('Artigos curtos sobre como os produtos da Shiftcore funcionam e as decisões técnicas por trás deles.')}</p>
        </div>

        <div className="blog-list">
          {posts.map((post) => (
            <article className="blog-card" key={post.slug} data-reveal>
              <div className="blog-card-meta">
                <span>{post.product}</span>
                <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                <span>{post.minutes} {t('min de leitura')}</span>
              </div>
              <h2><a href={`/blog/${post.slug}`}>{post[lang].title}</a></h2>
              <p>{post[lang].excerpt}</p>
              <a className="product-more" href={`/blog/${post.slug}`}>{t('Ler artigo')} <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BlogPostPage({ post }) {
  const { lang, t } = useLang()
  const content = post[lang]
  const link = productLinks[post.product]
  const others = posts.filter((item) => item.slug !== post.slug)

  return (
    <article className="catalog-page blog-page blog-post">
      <div className="technical-grid" aria-hidden="true" />
      <div className="container blog-post-layout">
        <a className="product-more blog-back" href="/blog">← {t('Voltar ao blog')}</a>

        <header className="blog-post-header" data-reveal>
          <div className="blog-card-meta">
            <span>{post.product}</span>
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span>{post.minutes} {t('min de leitura')}</span>
          </div>
          <h1>{content.title}</h1>
          <p className="blog-lead">{content.excerpt}</p>
        </header>

        <div className="blog-post-body">
          {content.sections.map((section) => (
            <section key={section.heading} data-reveal>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        {link ? (
          <div className="blog-post-cta" data-reveal>
            <strong>{post.product}</strong>
            <a className="product-cta" href={link.href} target="_blank" rel="noopener noreferrer">
              {t(link.label)} <span aria-hidden="true">↗</span>
            </a>
          </div>
        ) : null}

        <aside className="blog-more" data-reveal>
          <h2>{t('Mais artigos')}</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}>
                <a href={`/blog/${item.slug}`}>{item[lang].title}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  )
}

function CopyButton({ text }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Sem permissão de área de transferência: o link mailto continua disponível.
    }
  }

  return (
    <button type="button" className="copy-button" onClick={copy} aria-live="polite">
      {copied ? t('Copiado') : t('Copiar')}
    </button>
  )
}

function SaoPauloClock() {
  const { t, lang } = useLang()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const locale = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' }[lang] || 'pt-BR'
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(now)

  return (
    <div className="contact-status" role="status">
      <span className="status-dot" aria-hidden="true" />
      <div>
        <strong>{t('Canal aberto')}</strong>
        <small>{t('Horário em São Paulo')}: <time>{time}</time></small>
      </div>
    </div>
  )
}

const MESSAGE_LIMIT = 4000

function ContactPage() {
  const { t, tr } = useLang()
  const [formData, setFormData] = useState(initialContactForm)
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  function updateField(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: 'loading', message: t('Enviando sua mensagem...') })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(result.message || 'Não foi possível enviar sua mensagem agora.')
      }

      setFormData(initialContactForm)
      setStatus({
        type: 'success',
        message: t('Mensagem enviada com sucesso. O Grupo Shiftcore retornará em breve.'),
      })
    } catch (error) {
      setStatus({
        type: 'error',
        message: t(error.message),
      })
    }
  }

  return (
    <section className="contact-page">
      <div className="technical-grid" aria-hidden="true" />
      <NetworkCanvas />

      <div className="container contact-layout">
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">{t('Contato')}</span>
          <h1>{t('Vamos construir algo juntos?')}</h1>
          <p>
            {t('Entre em contato com o Grupo Shiftcore para falar sobre tecnologia, parcerias, produtos digitais e novas oportunidades.')}
          </p>

          <SaoPauloClock />

          <div className="contact-cards">
            {tr(contactCards).map((card) => (
              <article className="contact-info-card" key={card.title} data-reveal>
                <span>{card.title}</span>
                {card.href ? (
                  <div className="contact-info-row">
                    <a
                      href={card.href}
                      target={card.href.startsWith('http') ? '_blank' : undefined}
                      rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {card.content}
                    </a>
                    {card.href.startsWith('mailto:') ? <CopyButton text={card.content} /> : null}
                  </div>
                ) : (
                  <p>{card.content}</p>
                )}
              </article>
            ))}
          </div>
        </div>

        {status.type === 'success' ? (
          <div className="contact-form-card contact-success" role="status">
            <span className="success-mark" aria-hidden="true">✓</span>
            <span className="eyebrow">{t('Mensagem recebida')}</span>
            <h2>{t('Obrigado pelo contato!')}</h2>
            <p>{status.message}</p>
            <button className="button button-primary" type="button" onClick={() => setStatus({ type: 'idle', message: '' })}>
              {t('Enviar outra mensagem')}
            </button>
          </div>
        ) : (
        <form className="contact-form-card" onSubmit={handleSubmit} data-reveal>
          <div className="form-heading">
            <span className="eyebrow">{t('Mensagem')}</span>
            <h2>{t('Envie uma mensagem')}</h2>
          </div>

          <label>
            <span>{t('Nome')}</span>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={updateField}
              autoComplete="name"
              required
            />
          </label>

          <label>
            <span>{t('Email')}</span>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={updateField}
              autoComplete="email"
              required
            />
          </label>

          <label>
            <span>{t('Empresa')}</span>
            <input
              name="company"
              type="text"
              value={formData.company}
              onChange={updateField}
              autoComplete="organization"
            />
          </label>

          <fieldset className="subject-picker">
            <legend>{t('Assunto')}</legend>
            <div role="radiogroup" aria-label={t('Assunto')}>
              {subjectOptions.map((subject) => (
                <label className={`subject-chip ${formData.subject === subject ? 'is-active' : ''}`} key={subject}>
                  <input
                    type="radio"
                    name="subject"
                    value={subject}
                    checked={formData.subject === subject}
                    onChange={updateField}
                  />
                  <span>{t(subject)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            <span>{t('Mensagem')}</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={updateField}
              rows="6"
              minLength={12}
              maxLength={MESSAGE_LIMIT}
              required
            />
            <small className={`char-counter ${formData.message.length > 0 && formData.message.length < 12 ? 'is-short' : ''}`}>
              {formData.message.length < 12
                ? t('Mínimo de 12 caracteres')
                : `${formData.message.length} / ${MESSAGE_LIMIT}`}
            </small>
          </label>

          <button className="button button-primary" type="submit" disabled={status.type === 'loading'}>
            {status.type === 'loading' ? <span className="spinner" aria-hidden="true" /> : null}
            {status.type === 'loading' ? t('Enviando...') : t('Enviar mensagem')}
          </button>

          <p className="privacy-notice">
            {t('Ao enviar este formulário, você concorda com o tratamento dos seus dados conforme nossa')}{' '}
            <a href="/politica-de-privacidade">{t('Política de Privacidade')}</a>.
          </p>

          {status.message ? (
            <p className={`form-status form-status-${status.type}`} role="status">
              {status.message}
            </p>
          ) : null}
        </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer" data-reveal>
      <div className="container footer-layout">
        <div className="footer-brand">
          <strong>Grupo Shiftcore</strong>
          <span className="footer-divider" aria-hidden="true" />
          <p>{t('Softwares próprios para engenharia, automação, entretenimento e produtos digitais.')}</p>
        </div>

        <div className="footer-columns">
          <nav className="footer-column" aria-label={t('Links institucionais')}>
            <span>{t('Institucional')}</span>
            <a href="/blog">Blog</a>
            <a href="/#sobre">{t('Sobre')}</a>
            <a href="/contato">{t('Contato')}</a>
          </nav>

          <nav className="footer-column" aria-label={t('Portfólio')}>
            <span>{t('Portfólio')}</span>
            <a href="/solucoes">{t('Soluções')}</a>
            <a href="/jogos">{t('Jogos')}</a>
            <a href="https://vetorcad.com.br" target="_blank" rel="noopener noreferrer">VetorCAD</a>
            <a href="https://fer23d.github.io/metro-crime-vi/" target="_blank" rel="noopener noreferrer">Metro Crime VI</a>
          </nav>

          <nav className="footer-column" aria-label={t('Links legais')}>
            <span>{t('Legal')}</span>
            <a href="/termos-de-uso">{t('Termos de Uso')}</a>
            <a href="/politica-de-privacidade">{t('Política de Privacidade')}</a>
            <a href="/politica-de-cookies">{t('Política de Cookies')}</a>
            <a href="/contato">{t('Contato')}</a>
            <a href="/ads.txt">ads.txt</a>
          </nav>
        </div>

        <small className="footer-copy">
          © {new Date().getFullYear()} Grupo Shiftcore. {t('Todos os direitos reservados.')}
        </small>
        <small className="footer-signature">Designed, engineered and evolved by Shiftcore.</small>
      </div>
    </footer>
  )
}

function AppContent() {
  useScrollReveal()
  usePageMotion()
  useCardSpotlight()

  const { lang, tr } = useLang()
  const currentPath = splitPath().path
  const legalPage = legalPages[currentPath]
  const isContactPage = currentPath === '/contato'
  const catalogPage = catalogPages[currentPath]
  const blogPost = findPost(currentPath)
  const isBlogPage = currentPath === '/blog' || Boolean(blogPost)
  const isHomePage = !isContactPage && !legalPage && !catalogPage && !isBlogPage

  useEffect(() => {
    applySeo({ lang, path: currentPath, legalTitle: legalPage ? tr(legalPage.title) : undefined })
  }, [lang, currentPath, legalPage, tr])

  return (
    <div id="shiftcore-product-focused">
      <ScrollProgressBar />
      <Header isHome={isHomePage} />
      <main>
        {isContactPage ? (
          <ContactPage />
        ) : isBlogPage ? (
          blogPost ? <BlogPostPage post={blogPost} /> : <BlogIndexPage />
        ) : catalogPage ? (
          <CatalogPage page={catalogPage} />
        ) : legalPage ? (
          <LegalPage page={legalPage} />
        ) : (
          <div className="build-home">
            <BuildHero />
            <TechPulse />
            <ShiftcoreManifesto />
            <EngineeringTimeline />
            <ProductsOverview />
            <VetorCADShowcase />
            <MetroCrimeShowcase />
            <FutureArchitecture />
            <ContactSection />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
