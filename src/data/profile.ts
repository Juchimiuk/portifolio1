/**
 * Todo o conteúdo do site mora aqui.
 * Para atualizar uma informação, mude só este arquivo — os componentes leem daqui.
 *
 * Itens marcados com TODO são placeholders: confirme ou reescreva com a sua voz.
 */

export const profile = {
  name: "Juchimiuk",
  role: "Desenvolvedor Full-stack",
  headline:
    "Construo aplicações web e mobile com React, React Native e Node.js, do desenho da interface ao deploy.",
  availability: "Aberto a vagas remotas, híbridas e presenciais (CLT ou PJ)",
  location: "Itajaí, SC, Brasil",
  photo: "/henrique.jpg",
  // Gerado a partir de curriculo/vagas/henrique-juchimiuk-curriculo.html. Ao atualizar o currículo, gere o PDF de novo.
  cv: "/curriculo.pdf",
  cvFileName: "Henrique-Juchimiuk-Curriculo.pdf",
};

export type Contact = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export const contacts = {
  email: {
    label: "E-mail",
    value: "juchimiukdev@gmail.com",
    href: "mailto:juchimiukdev@gmail.com",
  },
  whatsapp: {
    label: "WhatsApp",
    value: "(+55) 47 98847-8664",
    href: "https://wa.me/5547988478664",
    external: true,
  },
  github: {
    label: "GitHub",
    value: "github.com/Juchimiuk",
    href: "https://github.com/Juchimiuk",
    external: true,
  },
} satisfies Record<string, Contact>;

export const about = {
  paragraphs: [
    "Desenvolvedor full stack com foco em front-end. Desde 2025, construo aplicações web e mobile com React, TypeScript e Node.js.",
    "Na Index Administração de Condomínios, desenvolvo interfaces e sistemas internos que transformam processos complexos em experiências simples e intuitivas, que dispensam treinamento. Em paralelo, crio o Ritza, aplicativo para treinadores de corrida, no qual atuo desde o design da experiência até a integração com serviços externos.",
    "Técnico em Desenvolvimento de Sistemas pelo SESI SENAI e concluindo Análise e Desenvolvimento de Sistemas na Univali.",
  ],
  facts: [
    { label: "Trabalho atual", value: "Index Administração de Condomínios" },
    { label: "Projeto paralelo", value: "Ritza, app para treinadores de corrida" },
    { label: "Concluindo", value: "Análise e Desenvolvimento de Sistemas, Univali" },
    { label: "Formação", value: "Técnico em Desenvolvimento de Sistemas, SESI SENAI" },
  ],
};

// Curado pelo que as vagas full stack (React + Node) pedem e que tem prova nos seus projetos.
// Não liste o que vem "de brinde" (JavaScript, Vite, Postman): dilui o que importa.
export const stack = [
  {
    group: "Front-end e mobile",
    items: ["React", "React Native (Expo)", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Back-end e dados",
    items: ["Node.js e Express", "PostgreSQL", "Prisma ORM", "APIs REST", "Testes automatizados"],
  },
  {
    group: "Ferramentas e integrações",
    items: ["Git e GitHub", "Docker", "Pagamentos com Stripe", "Integrações com APIs"],
  },
];

type Img = { src: string; width: number; height: number; alt: string };

/** Resumo do projeto na home. O detalhe técnico fica na página do estudo de caso. */
export type Project = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  role: string;
  tags: string[];
  images: { desktop: Img; mobile?: Img };
  host?: string;
  icon?: string;
  caseUrl: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "ritza",
    title: "Ritza",
    kind: "App para assessorias de corrida",
    summary:
      "O treinador monta a planilha, o aluno registra o treino e os dois acompanham a evolução, no celular e no computador.",
    role: "Projeto solo: app, painel web, API e banco de dados, do design ao código.",
    tags: ["React Native", "React", "Node.js", "PostgreSQL", "Stripe"],
    images: {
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
    host: "web.ritza.com.br",
    icon: "/projetos/ritza-icon.png",
    caseUrl: "/projetos/ritza/",
    live: "https://ritza.com.br",
  },
];

export type JourneyItem = {
  id: string;
  period: string;
  title: string;
  place: string;
  type: "Trabalho" | "Formação" | "Projeto próprio";
  description: string;
  points?: string[];
  link?: { label: string; href: string };
};

// Ordem: do mais antigo ao mais recente.
export const journey: JourneyItem[] = [
  {
    id: "senai",
    period: "2022 — 2024",
    title: "Técnico em Desenvolvimento de Sistemas integrado ao Ensino Médio",
    place: "SESI SENAI",
    type: "Formação",
    description: "1.200 horas. Algoritmos, estruturas de dados e engenharia de software.",
  },
  {
    id: "univali",
    period: "2025 — 2027",
    title: "Análise e Desenvolvimento de Sistemas",
    place: "Univali",
    type: "Formação",
    description: "Graduação em andamento, com conclusão prevista para o fim de 2027.",
  },
  {
    id: "index",
    period: "mar. 2025 — hoje",
    title: "Desenvolvedor Front-end",
    place: "Index Administração de Condomínios",
    type: "Trabalho",
    description:
      "Sistemas web com React, TypeScript e Tailwind CSS e, desde 2026, features no back-end com Node.js, Prisma e PostgreSQL.",
    points: [
      "Criei o painel em que os funcionários disparam as automações em n8n (Superlógica e Paybox), que poupam de 2 a 3 horas de trabalho manual por dia",
      "Reduzi o carregamento de telas de 16 s para 3 s, enxugando respostas da API e adicionando paginação",
      "Atendo os chamados dos sistemas, do diagnóstico à correção, e publico o front-end em produção",
    ],
  },
  {
    id: "ritza",
    period: "jul. 2026 — hoje",
    title: "Criador e desenvolvedor",
    place: "Ritza",
    type: "Projeto próprio",
    description:
      "Plataforma para assessorias esportivas, com app publicado na App Store em dezembro de 2026 e em uso por uma turma real. Faço sozinho o produto, o design e o código.",
    link: { label: "Ver estudo de caso", href: "/projetos/ritza/" },
  },
];

export const navItems = [
  { label: "Sobre", id: "sobre" },
  { label: "Projetos", id: "projetos" },
  { label: "Trajetória", id: "trajetoria" },
  { label: "Contato", id: "contato" },
];

/**
 * Link de um item do menu. Na home é âncora (#sobre); nas outras páginas volta
 * para a home (/#sobre) — menos "Contato", que é o rodapé e existe em todas.
 */
export const navHref = (id: string, home: boolean) =>
  home || id === "contato" ? `#${id}` : `/#${id}`;
