/*
 * Fonte única dos textos do site e do currículo.
 * Só entram fatos confirmados. Itens pendentes de confirmação ficam fora
 * (ver lista de pendências no PR).
 */

export const SITE = {
  name: "Paloma Amaral",
  role: "Analista Financeiro e de Processos",
  cvRole: "Analista Financeiro e de Processos | ERP e Sistemas de Gestão",
  email: "palomaamaral028@gmail.com",
  location: "Ribeirão Preto, SP",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://paloma-amaral.vercel.app",
  // Renderizados somente quando houver URL confirmada.
  linkedin: "https://www.linkedin.com/in/palomaamaral028/" as string,
  github: "" as string,
};

export const HERO = {
  role: "Analista financeiro e de processos",
  lead: "Mais de 4 anos de rotina financeira e administrativa. Hoje respondo pelo financeiro de 5 empresas de um grupo e desenvolvi o sistema de gestão que ele utiliza. Graduanda em Engenharia de Software (UNAERP), com formatura prevista para 07/2027.",
  availability: "CLT ou PJ, a negociar · presencial, híbrido ou home office",
};

export const AGREGO = [
  {
    title: "Caixa e pagamentos sob controle",
    text: "Confiro cerca de 8 caixas por dia, faço a conciliação bancária e apresento as contas a pagar por prioridade, conforme o saldo, para que a diretoria decida com informação.",
  },
  {
    title: "Rotinas que não dependem de uma pessoa",
    text: "Documento processos, treino usuários e participo de implantações de ERP (Accesys e Mogo). Fiz a documentação das funções e dos cargos das empresas.",
  },
  {
    title: "Tecnologia aplicada ao financeiro",
    text: "Quando a planilha deixou de dar conta, desenvolvi, com apoio de IA, o sistema que substituiu mais de 10 delas. Está em produção desde 06/2026, com regras de segurança, backup e log de auditoria.",
  },
  {
    title: "Atuação fiscal com limites claros",
    text: "Emito NFC-e e notas de serviço conforme a orientação da contabilidade, que responde pela parte fiscal, e acompanho parcelamentos e pendências junto a ela.",
  },
];

export type ProjectLink = { label: string; href: string };

/* Seção "Projetos" escondida por enquanto. Para voltar, troque para true. */
export const SHOW_PROJECTS: boolean = false;

export const PROJECTS: {
  id: string;
  name: string;
  status: string;
  text: string;
  tech?: string;
  links: ProjectLink[];
}[] = [
  {
    id: "caroni",
    name: "Caroni",
    status: "Sistema de gestão do grupo · em produção desde 06/2026",
    text: "Substituiu mais de 10 planilhas e reúne contas a pagar, conciliação, caixa, impostos, estoque e fechamento. A diretoria o consulta com login próprio. Código privado.",
    tech: "Next.js · TypeScript · Supabase e PostgreSQL",
    links: [],
  },
  {
    id: "morfi",
    name: "Morfi",
    status: "Gestão empresarial · no ar",
    text: "Financeiro, estoque e operação alimentam caixa, DRE e projeções, e cada empresa vê só os próprios dados. Acesso por convite; a demonstração usa dados fictícios.",
    tech: "Next.js · TypeScript · PostgreSQL",
    links: [
      { label: "Demonstração", href: "https://morfi.com.br/preview" },
      { label: "Site", href: "https://morfi.com.br" },
    ],
  },
  {
    id: "sitra",
    name: "Sitra",
    status: "Sites e sistemas sob medida · no ar",
    text: "Marca de soluções digitais do grupo BEPA: landing pages, sites institucionais e sistemas web. Atuo em Sistemas e Negócios, em equipe.",
    links: [
      { label: "Exemplos", href: "https://sitra.agenciabepa.com.br/#exemplos" },
      { label: "Site", href: "https://sitra.agenciabepa.com.br/" },
    ],
  },
];

export type Job = {
  title: string;
  org: string;
  period?: string;
  bullets: string[];
};

export const EXPERIENCE: Job[] = [
  {
    title: "Analista Administrativo e Financeiro (prestação de serviços PJ)",
    org: "Grupo Caroni (Empório Caroni, LGC Comércio de Gás, EcoService e outras 2 empresas do grupo)",
    period: "04/2025 – atual",
    bullets: [
      "Desde 03/2026, respondo pelo financeiro de 5 empresas de um mesmo grupo, em 4 segmentos, com apoio à contabilidade nas rotinas fiscais.",
      "Conferência diária de cerca de 8 fechamentos de caixa (varejo e gás) e do estoque de gás e água, com apuração de divergências.",
      "Contas a pagar: priorização conforme o saldo do dia, aprovação da diretoria, pagamentos (boletos, Pix e transferências) e negociação de prazos, parcelas e descontos.",
      "Emissão de NFC-e e notas fiscais de serviço, conforme a orientação da contabilidade, além de boletos e orçamentos; parcelamentos no Regularize.",
      "Conferência dos holerites e consolidação da folha por empresa, para saber quanto reservar.",
      "Pesquisa, cotação e implantação do ERP Mogo na nova unidade (cadastros, preços e cardápio) e orientação dos colegas no uso do sistema.",
      "Suporte de TI das empresas, acionando técnico externo apenas quando necessário.",
      "Desenvolvimento e manutenção do sistema de gestão do grupo (Caroni).",
      "04/2025 a 02/2026: emissão de notas fiscais, caixa, apoio ao financeiro e suporte de informática no escritório.",
    ],
  },
  {
    title: "Prestação de serviços avulsos",
    org: "Empório Hortifrutti & Armazém das Bebidas (meio período) e clientes particulares",
    period: "01/2024 – 04/2025",
    bullets: [
      "No Empório, treinei novos colaboradores nas rotinas do financeiro e no ERP Accesys e emiti notas fiscais.",
      "Para clientes particulares, fiz formatação, manutenção e instalação de computadores.",
      "Criei planilhas dinâmicas com macros no Excel, para uso pessoal ou profissional.",
    ],
  },
  {
    title: "Auxiliar Administrativa",
    org: "Empório Hortifrutti & Armazém das Bebidas",
    period: "06/2022 – 12/2023",
    bullets: [
      "Contas a pagar e a receber, com cobrança de clientes em atraso e negociação de prazos e descontos com fornecedores.",
      "Conciliação de pedidos, notas fiscais, pagamentos e extratos bancários; conferência de caixas e projeção de fluxo de caixa.",
      "Lançamento e emissão de NF-e, cadastros no ERP, precificação e margens, relatórios de vendas e estoque.",
      "Documentei as funções e os cargos das empresas.",
    ],
  },
  {
    title: "Assistente de Correspondente Bancário (temporário)",
    org: "Leonardo Lacerda, Pitangueiras (SP)",
    period: "03/2021 – 10/2021",
    bullets: [
      "Prospecção de clientes e primeiro contato para oferta de empréstimo consignado.",
      "Atendimento direto ao cliente: esclarecimento de dúvidas e acompanhamento, enquanto o correspondente cuidava da parte técnica com o banco.",
    ],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Financeiro",
    items: [
      "Contas a pagar e a receber",
      "Conciliação bancária",
      "Conferência de caixa",
      "Fluxo de caixa",
      "NFC-e, NF-e e notas de serviço",
      "Negociação com fornecedores",
    ],
  },
  {
    group: "Sistemas e dados",
    items: [
      "ERP Accesys e Mogo",
      "Excel e VBA",
      "SQL",
      "Power BI",
      "Next.js, React e TypeScript",
      "PostgreSQL e Supabase",
    ],
  },
  {
    group: "Processos",
    items: [
      "Documentação de processos",
      "Levantamento de requisitos",
      "Treinamento de usuários",
      "Scrum e XP",
      "Inglês: leitura e compreensão",
    ],
  },
];

export const EDUCATION = {
  degrees: [
    {
      title: "Engenharia de Software",
      org: "UNAERP, Ribeirão Preto",
      period: "08/2023 – 07/2027 (previsão) · cursando o 7º período",
    },
    {
      title: "Técnico em Administração",
      org: "ETEC Prof. Idio Zucchi",
      period: "Concluído em 06/2022",
    },
    {
      title: "Técnico em Desenvolvimento de Sistemas",
      org: "ETEC Prof. Idio Zucchi",
      period: "Concluído em 07/2020",
    },
  ],
  courses: [
    "Data Analytics com Power BI — Digital Innovation One (82 h)",
    "Inglês — Remington (288 h)",
  ],
};

export const CONTACT = {
  title: "Entre em contato.",
  text: "Procuro uma posição em Ribeirão Preto e região como analista financeiro ou administrativo, ou como analista de implantação de ERP e de processos. Estou aberta à negociação tanto em CLT quanto em PJ, para trabalho presencial, híbrido ou home office, com disponibilidade de horários e de viagens.",
};

export const CV = {
  summary:
    "Analista administrativa e financeira com mais de 4 anos em contas a pagar e a receber, conferência de caixa, conciliação bancária e emissão de notas fiscais. Responsável pelo financeiro de 5 empresas de um grupo, em 4 segmentos, e pelo sistema de gestão que desenvolvi e mantenho em produção. Cursando Engenharia de Software (UNAERP, formatura em 07/2027).",
  objective:
    "Analista Financeiro ou Administrativo, ou Analista de Implantação de ERP e de Processos. CLT ou PJ, a negociar; presencial, híbrido ou home office.",
  projects: [
    "Caroni (em produção desde 06/2026): sistema de gestão financeira e administrativa do grupo. Next.js, TypeScript e PostgreSQL.",
    "Morfi (morfi.com.br): gestão multiempresa com financeiro, estoque e DRE, com demonstração interativa pública.",
    "Sitra (sitra.agenciabepa.com.br): sites, landing pages e sistemas sob medida, em equipe.",
  ],
  experience: [
    {
      title: "Analista Administrativo e Financeiro (prestação de serviços PJ)",
      org: "Grupo Caroni (Empório Caroni, LGC Comércio de Gás, EcoService e outras 2 empresas)",
      period: "04/2025 - Atual",
      bullets: [
        "Financeiro de 5 empresas de 4 segmentos (varejo alimentar, água e gás, locação de máquinas e coleta de resíduos); emissão de NFC-e e notas de serviço, conforme a orientação da contabilidade.",
        "Conferência diária de cerca de 8 caixas (dinheiro, cartões e vendas) e do estoque de gás e água, com apuração de divergências.",
        "Contas a pagar: priorização conforme o saldo, pagamentos aprovados pela diretoria (boletos, Pix e transferências) e negociação de prazos, parcelas e descontos.",
        "Conferência de holerites e consolidação da folha por empresa; parcelamentos no Regularize, junto à contabilidade.",
        "Pesquisa, cotação e implantação do ERP Mogo em nova unidade, com treinamento dos usuários.",
        "Desenvolvimento e manutenção, em produção desde 06/2026, do sistema de gestão do grupo (Next.js, TypeScript e PostgreSQL), que substituiu mais de 10 planilhas e é consultado pela diretoria.",
      ],
    },
    {
      title: "Prestação de serviços avulsos",
      org: "Empório Hortifrutti & Armazém das Bebidas (meio período) e clientes particulares",
      period: "01/2024 - 04/2025",
      bullets: [
        "No Empório: treinamento de novos colaboradores nas rotinas do financeiro e no ERP Accesys; emissão de notas fiscais.",
        "Para clientes particulares: formatação, manutenção e instalação de computadores; planilhas dinâmicas com macros no Excel.",
      ],
    },
    {
      title: "Auxiliar Administrativa",
      org: "Empório Hortifrutti & Armazém das Bebidas",
      period: "06/2022 - 12/2023",
      bullets: [
        "Contas a pagar e a receber, cobrança de clientes e negociação com fornecedores.",
        "Conciliação de pedidos, notas e extratos; conferência de caixas e projeção de fluxo de caixa.",
        "Emissão e lançamento de NF-e, cadastros no ERP, precificação e relatórios; documentei as funções e os cargos das empresas.",
      ],
    },
    {
      title: "Assistente de Correspondente Bancário (temporário)",
      org: "Leonardo Lacerda, Pitangueiras (SP)",
      period: "03/2021 - 10/2021",
      bullets: ["Prospecção e atendimento a clientes para oferta de empréstimo consignado."],
    },
  ],
  education: [
    "Engenharia de Software, UNAERP | 08/2023 - 07/2027 (previsão)",
    "Técnico em Administração, ETEC Prof. Idio Zucchi | 06/2022",
    "Técnico em Desenvolvimento de Sistemas, ETEC Prof. Idio Zucchi | 07/2020",
  ],
  skills: [
    {
      group: "Financeiro",
      text: "contas a pagar e a receber, conciliação bancária, conferência de caixa, fluxo de caixa, NF-e, NFC-e e notas de serviço, negociação com fornecedores.",
    },
    {
      group: "Sistemas e dados",
      text: "ERP (Accesys e Mogo), Excel e VBA, SQL, Power BI, Next.js, React, TypeScript, PostgreSQL.",
    },
    {
      group: "Processos",
      text: "documentação de processos, levantamento de requisitos, treinamento de usuários, Scrum e XP, inglês (leitura e compreensão).",
    },
  ],
  courses: [
    "Data Analytics com Power BI, Digital Innovation One (82 h)",
    "Inglês, Remington (288 h)",
  ],
};
