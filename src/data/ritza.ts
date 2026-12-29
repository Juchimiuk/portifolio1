/**
 * Conteúdo da página técnica do Ritza (/projetos/ritza/).
 * Números levantados do código em 29/12/2026. Atualize quando mudarem.
 */

export type Screen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  text: string;
};

export type ScreenGroup = {
  id: string;
  label: string;
  kind: "phone" | "browser";
  host?: string;
  screens: Screen[];
};

const screens: ScreenGroup[] = [
  {
    id: "app",
    label: "App",
    kind: "phone",
    screens: [
      {
        src: "/projetos/ritza-app.jpg",
        width: 600,
        height: 1299,
        alt: "Tela inicial do app do aluno, com o treino do dia e os próximos treinos",
        title: "Início do aluno",
        text: "O treino do dia aparece primeiro, seguido dos próximos da semana. O aluno abre o app e já sabe o que fazer.",
      },
      {
        src: "/projetos/ritza-treino-strava.jpg",
        width: 600,
        height: 1299,
        alt: "Treino importado do Strava, com percurso, distância, tempo e ritmo",
        title: "Treino importado",
        text: "A atividade chega do Strava com percurso, distância, tempo e ritmo, sem o aluno digitar nada.",
      },
      {
        src: "/projetos/ritza-marcas.jpg",
        width: 600,
        height: 1299,
        alt: "Tela Minhas marcas, com o recorde nos 5 km e o gráfico de evolução do ritmo",
        title: "Marcas e evolução",
        text: "Recordes por distância, gráfico de evolução do ritmo e projeção de tempo para as próximas provas.",
      },
    ],
  },
  {
    id: "web",
    label: "Web",
    kind: "browser",
    host: "web.ritza.com.br",
    screens: [
      {
        src: "/projetos/ritza-web.png",
        width: 1917,
        height: 941,
        alt: "Painel web do treinador, com alunos ativos, constância e treinos do dia",
        title: "Painel do dia",
        text: "Quem treinou, como está a constância da turma e quem precisa de atenção.",
      },
      {
        src: "/projetos/ritza-web-alunos.png",
        width: 1916,
        height: 942,
        alt: "Lista de alunos com professor, constância, último treino e plano",
        title: "Alunos",
        text: "A assessoria inteira em uma tabela, com busca, filtros e ordenação por constância ou último treino.",
      },
      {
        src: "/projetos/ritza-web-ficha.png",
        width: 1919,
        height: 940,
        alt: "Ficha de uma aluna com o calendário de treinos do mês",
        title: "Ficha do aluno",
        text: "O mês planejado ao lado do que foi feito. Dá para duplicar a semana e exportar o plano em PDF.",
      },
      {
        src: "/projetos/ritza-web-agenda.png",
        width: 1917,
        height: 938,
        alt: "Agenda do mês com os treinos feitos e não feitos de cada dia",
        title: "Agenda",
        text: "Todos os treinos da turma, dia a dia, com o detalhe do dia selecionado ao lado.",
      },
      {
        src: "/projetos/ritza-web-chat.png",
        width: 1916,
        height: 940,
        alt: "Chat da assessoria, com a lista de conversas e as mensagens da turma",
        title: "Chat",
        text: "Conversa com a turma ou com um aluno, em tempo real e sincronizada com o app.",
      },
    ],
  },
];

export const ritza = {
  name: "Ritza",
  tagline: "Plataforma para assessorias esportivas",
  summary:
    "O treinador planeja a semana no computador, o aluno recebe o treino no celular e os dois acompanham a evolução no mesmo lugar.",
  icon: "/projetos/ritza-icon.png",
  links: [
    { label: "App Store", href: "https://apps.apple.com/br/app/ritza-app-para-assessorias/id6813259612" },
    { label: "Site", href: "https://ritza.com.br" },
    { label: "Web do treinador", href: "https://web.ritza.com.br" },
  ],

  facts: [
    { label: "Meu papel", value: "Produto, design, app, web, API e banco de dados" },
    { label: "Período", value: "Julho de 2026 até hoje" },
    { label: "Situação", value: "iPhone na App Store e Android em teste fechado" },
    { label: "Uso", value: "Uma turma real, com um professor e seus alunos" },
  ],

  numbers: [
    { value: "130 mil", label: "linhas de TypeScript" },
    { value: "43", label: "tabelas no PostgreSQL" },
    { value: "271", label: "testes automatizados na API" },
    { value: "500+", label: "commits em seis meses" },
  ],

  story: [
    {
      title: "O problema",
      text: "Uma assessoria costuma se dividir entre planilha, grupo de mensagens e o aplicativo do relógio. O treinador perde tempo juntando informação e demora a perceber que um aluno parou de treinar.",
    },
    {
      title: "A solução",
      text: "O Ritza reúne planejamento, registro do treino, conversa e mensalidade. O treinador vê o planejado ao lado do realizado, e o aluno encontra tudo em um app só.",
    },
    {
      title: "Meu trabalho",
      text: "Faço o projeto sozinho, da definição do produto à publicação na loja. Isso me obriga a pensar em cada funcionalidade de ponta a ponta: tela, regra de negócio, banco e operação.",
    },
  ],

  features: [
    {
      title: "Para o aluno",
      items: [
        "Treino do dia, planilha da semana e histórico",
        "Corrida gravada por GPS, com orientação por voz nas etapas do treino",
        "Atividades importadas de Strava, Garmin e Apple Health",
        "Recordes, conquistas e widgets na tela inicial",
      ],
    },
    {
      title: "Para o treinador",
      items: [
        "Treinos por etapas, com alvo de ritmo ou frequência cardíaca",
        "Comparação entre o planejado e o realizado",
        "Aviso de alunos que pararam de treinar",
        "Corrida, ciclismo, natação e musculação",
      ],
    },
    {
      title: "Para a assessoria",
      items: [
        "Equipe com vários professores e troca de responsável",
        "Mensalidades com Pix copia e cola e lembretes",
        "Chat, mural e feed da turma",
        "Visão financeira com inadimplência e risco de saída",
      ],
    },
  ],

  screens,

  architecture: {
    clients: [
      { name: "App", tech: "React Native e Expo" },
      { name: "Web do treinador", tech: "React e Vite" },
      { name: "Painel admin", tech: "React e Vite" },
      { name: "Site", tech: "HTML, CSS e JS" },
    ],
    api: {
      name: "API Ritza",
      tech: "Node.js, Express e TypeScript",
      pieces: ["REST", "Socket.IO", "Webhooks", "Tarefas agendadas"],
    },
    data: { name: "PostgreSQL", tech: "43 tabelas" },
    services: ["Strava", "Garmin", "Stripe", "Google Cloud Storage", "Resend", "Expo Push"],
  },

  parts: [
    {
      name: "App",
      size: "72 mil linhas",
      stack: ["React Native 0.88", "Expo SDK 58", "TypeScript", "Reanimated", "React Navigation", "HealthKit"],
      points: [
        "GPS em segundo plano, com recuperação da corrida se o sistema fechar o app",
        "Fila de envio: a corrida fica salva no celular e sobe quando a internet volta",
        "Widgets e acompanhamento da corrida na tela bloqueada",
      ],
    },
    {
      name: "Web do treinador",
      size: "23 mil linhas",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Radix UI", "Leaflet"],
      points: [
        "Componentes próprios sobre o Radix UI, que cuida de foco e teclado",
        "Tabelas com seleção múltipla e ações em massa",
        "Mapas das atividades e chat com presença e indicador de digitação",
      ],
    },
    {
      name: "API",
      size: "27 mil linhas",
      stack: ["Node.js", "Express", "TypeScript", "Prisma", "Zod", "JWT", "Socket.IO"],
      points: [
        "Rotas separadas por domínio, como treinos, equipe, financeiro e suporte",
        "Dados isolados por assessoria, com permissões por papel",
        "Regras de negócio em funções puras, fáceis de testar sem banco",
      ],
    },
    {
      name: "Painel admin",
      size: "6 mil linhas",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Radix UI"],
      points: [
        "Gestão de assessorias, usuários e códigos de ativação",
        "Chamados de suporte e denúncias",
        "Saúde da API e registro das requisições",
      ],
    },
  ],

  specs: [
    { label: "Banco de dados", value: "PostgreSQL com Prisma. 43 tabelas e 69 migrations versionadas." },
    { label: "Autenticação", value: "JWT com revogação ao trocar a senha e senhas com bcrypt." },
    { label: "Segurança", value: "Tokens de integração cifrados com AES-256-GCM, limite de tentativas, CORS restrito e Helmet." },
    { label: "Tempo real", value: "Socket.IO, com um canal por turma e um por usuário." },
    { label: "Arquivos", value: "Google Cloud Storage, com bucket privado para comprovantes." },
    { label: "Notificações", value: "Expo Push no celular e Resend para e-mails." },
    { label: "Assinaturas", value: "Stripe integrado em ambiente de teste. Hoje a ativação é por código." },
    { label: "Testes", value: "271 testes na API com node:test, em regras como cobrança, permissões e importação." },
    { label: "Infraestrutura", value: "API em contêiner com Coolify e banco local com Docker." },
  ],

  decisions: [
    {
      title: "A mesma corrida por dois caminhos",
      problem: "Quem liga o Garmin ao Strava envia cada treino duas vezes.",
      solution:
        "A API compara horário e distância para reconhecer a repetição e mantém só a fonte mais completa, em uma ordem de prioridade definida.",
    },
    {
      title: "Corrida que não se perde",
      problem: "O sistema pode fechar o app no meio do treino, e nem todo percurso tem sinal.",
      solution:
        "O progresso é gravado no aparelho durante a corrida. O app retoma de onde parou e envia o resultado quando houver conexão.",
    },
    {
      title: "Pix sem intermediário",
      problem: "Um provedor de pagamento cobraria taxa sobre cada mensalidade.",
      solution:
        "A API monta o código Pix no padrão do Banco Central, com valor e identificador. O aluno paga direto à assessoria.",
    },
    {
      title: "Tarefas agendadas sem fila",
      problem: "Lembretes, cobranças do mês e avisos de inatividade precisam rodar sozinhos.",
      solution:
        "Eles rodam dentro da própria API. Para o volume atual, isso evita manter uma fila e deixa tudo em um deploy só.",
    },
  ],

  hero: {
    desktop: {
      src: "/projetos/ritza-web.png",
      width: 1917,
      height: 941,
      alt: "Painel web do treinador no Ritza, com alunos ativos, constância e treinos do dia",
    },
    mobile: {
      src: "/projetos/ritza-app.jpg",
      width: 600,
      height: 1299,
      alt: "Tela inicial do app do aluno no Ritza, com o treino do dia e os próximos treinos",
    },
  },
};
