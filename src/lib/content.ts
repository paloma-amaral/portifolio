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
  relocation: "Mudança para Ribeirão Preto em andamento · disponível para início imediato",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Renderizados somente quando houver URL confirmada.
  linkedin: "https://www.linkedin.com/in/palomadias028/" as string,
  github: "" as string,
};

export const HERO = {
  name: "Paloma Amaral",
  tagline: "Financeiro, processos e sistemas de gestão.",
  role: "Analista Financeiro e de Processos",
  sub: "Cuido do financeiro de 5 empresas, emito as notas fiscais e desenvolvi o sistema de gestão que o grupo usa todos os dias. Cursando Engenharia de Software (UNAERP), formatura em 07/2027.",
};

export const ABOUT = {
  title: "Quem está por trás do sistema.",
  paragraphs: [
    "Sou analista administrativa e financeira, com mais de 4 anos de rotina em contas a pagar e a receber, conferência de caixa, conciliação bancária e emissão de notas fiscais. Hoje sou a única pessoa do financeiro de 5 empresas de um mesmo grupo, em 4 segmentos, então a rotina de pagamentos, caixa e emissão de notas passa por mim, com a contabilidade responsável pela parte fiscal.",
    "Participei de implantações de ERP, treinei usuários e, quando a planilha deixou de dar conta, desenvolvi com apoio de IA o sistema de gestão do grupo, o Caroni, que reúne o que antes ficava em mais de 10 planilhas. Estudo Engenharia de Software na UNAERP (7º período de 8) e busco a área onde finanças e tecnologia se encontram: implantação de sistemas, processos e análise financeira.",
    "Sou de Pitangueiras (SP) e estou me mudando para Ribeirão Preto.",
  ],
  principles: [
    { title: "Rotina que funciona sem mim", text: "Documento os processos para que a operação não dependa de uma pessoa só." },
    { title: "Número conferido", text: "Caixa, extrato e sistema de vendas são conferidos entre si antes do fechamento." },
    { title: "Ferramenta sob medida", text: "Quando a planilha não basta, transformo a rotina em sistema, com os limites explicados." },
  ],
};

export const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Supabase",
  "PostgreSQL",
  "Git",
  "Power BI",
  "Excel",
  "SQL",
];

export const SYSTEM_FACTS = [
  { value: "5", label: "empresas, em 4 segmentos" },
  { value: "Mais de 10", label: "planilhas substituídas" },
  { value: "06/2026", label: "em produção" },
  { value: "2 por dia", label: "pessoas registram os dados; a diretoria consulta" },
];

export const SYSTEM_SCREENS = [
  { kind: "pagar" as const, title: "Contas a pagar", caption: "Programação diária e vencimentos num só lugar." },
  { kind: "conciliacao" as const, title: "Conciliação bancária", caption: "Extrato colado em lote e regras de de-para." },
  { kind: "caixa" as const, title: "Conferência de caixa", caption: "Faturamento consultável até o dia anterior." },
  { kind: "mutuo" as const, title: "Contrato de mútuo", caption: "Gerado a partir de origem, destino e valor." },
];

export const SERVICES = [
  {
    title: "Sistemas de gestão sob medida",
    text: "Contas a pagar, caixa, conciliação, estoque e fechamento num sistema só, desenhado a partir da rotina da empresa.",
    gets: "Sistema web, relatórios e treinamento da equipe.",
    art: "sistema" as const,
  },
  {
    title: "Sites e páginas",
    text: "Site institucional ou página de apresentação, responsivo, com o texto organizado para leitura rápida.",
    gets: "Site publicado e ajustes depois da entrega.",
    art: "site" as const,
  },
  {
    title: "Automação de rotinas financeiras",
    text: "Importação de extratos e planilhas, conciliação com regras e conferência de caixa.",
    gets: "Fluxo documentado e a ferramenta para a rotina.",
    art: "fluxo" as const,
  },
];

export const WORKS = [
  {
    title: "Caroni: sistema de gestão do grupo",
    status: "Em produção",
    problem: "Mais de 10 planilhas que não se comunicavam. Hoje: contas a pagar, conciliação, caixa, impostos, estoque e fechamento num só lugar.",
    tech: "Next.js · TypeScript · Supabase/PostgreSQL",
    art: "sistema" as const,
  },
  {
    title: "Morfi: gestão para várias empresas",
    status: "Em desenvolvimento",
    problem:
      "Produto construído a partir da experiência com o Caroni: várias empresas e filiais, contas a pagar e receber, estoque, manutenção, locações e conciliação. Autenticação, permissões por empresa e auditoria já implementadas; ainda não homologado para produção.",
    tech: "Next.js · TypeScript · PostgreSQL · 291 testes automatizados",
    art: "fluxo" as const,
  },
  {
    title: "Cremoso: operações entre unidades",
    status: "Publicado, em validação",
    problem:
      "Pedido entre unidades, separação, conferência em duas etapas, recebimento com faltas e sobras e consolidação para o ERP.",
    tech: "Next.js · Supabase · Vercel",
    art: "pagar" as const,
  },
  {
    title: "FieldOS: ordens de serviço e técnicos em campo",
    status: "Em desenvolvimento",
    problem:
      "Gestão de ordens de serviço, ordens técnicas, orçamentos e agenda, com perfis de acesso para administrador, atendente, vendedor e técnico.",
    tech: "React · TypeScript · NestJS · Prisma · MySQL/TiDB",
    art: "sistema" as const,
  },
  {
    title: "Sitra (BEPA): sites e sistemas sob medida",
    status: "Em estruturação",
    problem:
      "Marca de sites, landing pages e sistemas personalizados, em parceria. Inclui o Zap-Commerce, catálogo de atacado com pedido no WhatsApp, funcional como demonstração.",
    tech: "React · Vite · NestJS · Prisma · PostgreSQL",
    art: "site" as const,
  },
  {
    title: "Este portfólio",
    status: "Em produção",
    problem: "Apresentar trajetória e trabalhos num só lugar.",
    tech: "Next.js · React · Tailwind · Framer Motion",
    art: "site" as const,
  },
];

export const SYSTEM_CASE = {
  title: "Sistema de gestão financeira e administrativa",
  context:
    "Um grupo de 5 empresas em 4 segmentos (varejo alimentar, água e gás, locação de máquinas e coleta de resíduos) controlava o financeiro em mais de 10 planilhas que não se comunicavam. As contas mensais dependiam de um lembrete de papel, e a rotina dependia de uma única pessoa.",
  did: "Desenvolvi, com apoio de IA, um sistema web único e o mantenho em produção desde 06/2026. Ele reúne contas a pagar, conciliação bancária, conferência de caixa, impostos, folha e escalas, estoque, frota, fichas técnicas de produção e fechamento por empresa e do grupo.",
  results: [
    "Duas pessoas registram os dados todos os dias; a diretoria consulta o sistema como ponto de informação.",
    "Relatório de tudo que foi pago e visão do total a pagar e dos vencimentos, que antes dependia de lembrete em papel.",
    "Contrato de mútuo entre empresas do grupo gerado automaticamente a partir de conta de origem, conta de destino e valor (antes: caderno e Word).",
    "Faturamento consultável até o dia anterior, assim que o caixa é conferido (antes: só por fórmula em planilha).",
    "A diretoria acompanha pagamentos, vencimentos e faturamento com login próprio, sem abrir planilha e sem depender de saber filtrar no Excel.",
    "O ERP contratado não entregava painel nem juntava os setores numa visão só. Com o sistema, o fechamento do mês mostra o que cresceu, o que não cresceu e onde procurar a causa.",
  ],
  how: "Next.js, React, TypeScript, Tailwind e Supabase (PostgreSQL), com regras de segurança por linha, backup, log de auditoria e 17 verificações e testes automatizados executados a cada build.",
  limits:
    'Os dados entram manualmente (extrato colado em lote e planilhas .xlsx importadas), porque bancos e ERP não oferecem API. A conciliação usa regras de "de-para" para reduzir o trabalho manual.',
  code: "Código privado. Posso demonstrar o sistema em entrevista.",
  doc: {
    title: "Documentação da rotina financeira",
    text: "Documentei a rotina diária (caixa, pagamento de fornecedores, contas a pagar, saldos e aprovação) para reduzir a dependência de uma pessoa.",
  },
};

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
      "Desde 03/2026, respondo pelo financeiro de 5 empresas de um mesmo grupo, em 4 segmentos, e apoio a contabilidade nas rotinas fiscais.",
      "Todos os dias confiro cerca de 8 fechamentos de caixa (varejo e gás): conto o dinheiro, confiro cartões no banco e comparo tudo com as vendas do sistema. Se não fecha, investigo com a equipe.",
      "Confronto a contagem diária do estoque de gás e água com as vendas registradas e apuro as diferenças.",
      "Contas a pagar: apresento vencidas e a vencer por prioridade, conforme o saldo do dia; a diretoria decide e eu pago (boletos, Pix e transferências). Negocio prazos, parcelas e descontos com fornecedores e financeiras.",
      "Emito NFC-e e notas fiscais de serviço, conforme a orientação da contabilidade, além de boletos e orçamentos; negocio taxas de maquininha.",
      "Confiro os holerites um a um (cálculos, horas extras, feriados, descontos) e consolido a folha por empresa para saber quanto reservar.",
      "Faço parcelamentos no Regularize e, a pedido da diretoria, acompanho pendências com certificado digital e participo das reuniões com a contabilidade, que responde pela parte fiscal.",
      "Pesquisei e cotei o ERP da nova unidade (sorveteria), o Mogo, e cuido de cadastros, preços e cardápio; sou a referência dos colegas no uso do sistema e aprendo antes para poder orientar.",
      "Suporte de TI das empresas: diagnóstico e manutenção de computadores, contas e aplicativos, acionando técnico externo só quando necessário. Também faço idas ao banco com procuração (cheques e talões).",
      "Desenvolvi e mantenho o sistema de gestão do grupo (projeto acima).",
      "04/2025 a 02/2026: emissão de notas fiscais, caixa, apoio ao financeiro e suporte de informática no escritório.",
    ],
  },
  {
    title: "Jovem Aprendiz de Administração",
    org: "Usina Pitangueiras, Pitangueiras (SP)",
    period: "05/2024 – 04/2025",
    bullets: [
      "Almoxarifado nos primeiros meses: organização das requisições.",
      "Depois, em compras: follow-up com fornecedores por e-mail, WhatsApp e ligação para acompanhar prazos de entrega.",
    ],
  },
  {
    title: "Prestação de serviços avulsos (meio período, paralelo à usina)",
    org: "Empório Hortifrutti & Armazém das Bebidas",
    period: "01/2024 – 04/2025",
    bullets: [
      "Treinei novos colaboradores nas rotinas do financeiro e no uso do ERP Accesys.",
      "Emiti notas fiscais.",
    ],
  },
  {
    title: "Auxiliar Administrativa",
    org: "Empório Hortifrutti & Armazém das Bebidas",
    period: "06/2022 – 12/2023",
    bullets: [
      "Contas a pagar e a receber, com cobrança de clientes em atraso e negociação de prazos e descontos com fornecedores.",
      "Conciliação de pedidos, notas fiscais, pagamentos e extratos bancários; conferência de caixas e projeção de fluxo de caixa.",
      "Lançamento e conferência de NF-e, boletos e DANFEs; emissão de NF-e de compra e venda.",
      "Cadastro de produtos, fornecedores e clientes no ERP; precificação, margens e acompanhamento da concorrência.",
      "Relatórios de vendas, estoque e financeiros; inventários periódicos.",
      "Documentei as atribuições do cargo para a contratação do substituto.",
    ],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Financeiro e notas fiscais",
    items: [
      "Contas a pagar e a receber",
      "Cobrança de clientes",
      "Conciliação bancária",
      "Conferência de caixa",
      "Fluxo de caixa e projeções",
      "NFC-e, NF-e e notas de serviço",
      "Orçamentos",
      "Precificação e margens",
      "Negociação com fornecedores e adquirentes",
      "Follow-up com fornecedores",
      "Rotinas de fechamento mensal",
    ],
  },
  {
    group: "Desenvolvimento",
    items: [
      "Next.js e React",
      "TypeScript e Node.js",
      "Python (básico)",
      "APIs REST",
      "PostgreSQL, Supabase, TiDB e MySQL",
      "Deploy na Vercel e no Render",
      "Firebase e Google Cloud",
      "Git e GitHub",
      "Sistemas de gestão com apoio de IA",
    ],
  },
  {
    group: "Dados e negócios",
    items: [
      "SQL",
      "Excel (controles, fórmulas e relatórios)",
      "Excel com VBA (mini-ERP)",
      "Word e documentação",
      "Power BI (introdutório)",
      "Relatórios financeiros e operacionais",
      "Planos de negócio e orçamentação",
      "Propostas comerciais e documentação técnica",
    ],
  },
  {
    group: "Processos e sistemas",
    items: [
      "Levantamento de requisitos",
      "Modelagem de regras de negócio",
      "Documentação de processos",
      "ERP Accesys e Mogo (cadastros e treinamento de usuários)",
      "Scrum e XP (faculdade)",
      "Automação com Arduino e sensores",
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
  title: "Vamos conversar.",
  text: "Procuro uma posição em Ribeirão Preto e região como analista financeiro ou administrativo, ou como analista de implantação de ERP e de processos. Aceito CLT ou PJ, presencial, híbrido ou home office, com disponibilidade de horários e de viagens.",
};

export const CV = {
  summary:
    "Analista administrativa e financeira com mais de 4 anos de experiência em contas a pagar e a receber, conferência de caixa, conciliação bancária, fluxo de caixa e emissão de NF-e, NFC-e e notas de serviço. Responsável pelo financeiro de 5 empresas de um mesmo grupo, em 4 segmentos, com apoio à contabilidade nas rotinas fiscais. Atuação em implantações de ERP e treinamento de usuários. Desenvolvimento e manutenção, em produção, de um sistema de gestão que substituiu mais de 10 planilhas desconectadas, usado diariamente e consultado pela diretoria. Cursando Engenharia de Software (UNAERP, formatura em 07/2027). Mudança para Ribeirão Preto em andamento.",
  objective:
    "Analista Financeiro ou Administrativo, ou Analista de Implantação de ERP e de Processos. CLT ou PJ; presencial, híbrido ou home office; disponibilidade de horários e de viagens.",
  projects: [
    "Caroni (em produção desde 06/2026): sistema de gestão financeira e administrativa do grupo (contas a pagar, conciliação bancária, conferência de caixa, impostos, estoque, frota e fechamento). Next.js, TypeScript, PostgreSQL/Supabase.",
    "Morfi (em desenvolvimento): sistema de gestão multiempresa com contas a pagar e receber, estoque, manutenção, locações, auditoria e controle de acesso por empresa. 291 testes automatizados.",
    "Cremoso Operações (publicado, em validação): pedidos, conferência e recebimento entre unidades, com consolidação para o ERP.",
    "FieldOS (em desenvolvimento): gestão de ordens de serviço, orçamentos e agenda de técnicos em campo.",
    "Mini-ERP em Excel com VBA: controle de vendas, despesas e ordens de serviço para pequeno negócio.",
  ],
  experience: [
    {
      title: "Analista Administrativo e Financeiro (prestação de serviços PJ)",
      org: "Grupo Caroni (Empório Caroni, LGC Comércio de Gás, EcoService e outras 2 empresas do grupo)",
      period: "04/2025 - Atual",
      bullets: [
        "Respondo pelo financeiro de 5 empresas de 4 segmentos (varejo alimentar, água e gás, locação de máquinas e coleta de resíduos) e emito as notas fiscais.",
        "Conferência diária de cerca de 8 caixas (dinheiro, cartões e vendas) e do estoque de gás e água, com apuração de divergências.",
        "Contas a pagar: priorização de vencidos e a vencer conforme o saldo, aprovação da diretoria, pagamentos (boletos, Pix, transferências) e negociação de prazos, parcelas e descontos com fornecedores e financeiras.",
        "Emissão de NFC-e e notas fiscais de serviço, conforme orientação da contabilidade, além de boletos e orçamentos; negociação de taxas de maquininha.",
        "Conferência de holerites e consolidação da folha por empresa (horas extras, feriados e descontos) para previsão do valor a reservar.",
        "Parcelamentos no Regularize e acompanhamento de pendências com certificado digital, junto à contabilidade, a pedido da diretoria.",
        "Pesquisa, cotação e implantação do ERP Mogo em nova unidade (cadastros, preços e cardápio) e treinamento dos usuários.",
        "Suporte de TI interno: diagnóstico e manutenção de computadores, contas e aplicativos, com acionamento de técnico externo quando necessário.",
        "Desenvolvi, com apoio de IA, e mantenho em produção desde 06/2026 o sistema de gestão do grupo (Next.js, TypeScript e PostgreSQL), usado diariamente e consultado pela diretoria; automatizei a geração de contratos de mútuo entre as empresas.",
      ],
    },
    {
      title: "Aprendiz de Administração",
      org: "Usina Pitangueiras - Pitangueiras, SP",
      period: "05/2024 - 04/2025",
      bullets: [
        "Almoxarifado nos primeiros meses e, depois, setor de compras.",
        "Follow-up com fornecedores por telefone e mensagem para acompanhar prazos de entrega.",
      ],
    },
    {
      title: "Prestação de serviços avulsos, meio período (paralelo à usina)",
      org: "Empório Hortifrutti & Armazém das Bebidas LTDA",
      period: "01/2024 - 04/2025",
      bullets: [
        "Treinamento de novos colaboradores nas rotinas do financeiro e no uso do ERP Accesys; emissão de notas fiscais.",
      ],
    },
    {
      title: "Auxiliar Administrativa",
      org: "Empório Hortifrutti & Armazém das Bebidas LTDA",
      period: "06/2022 - 12/2023",
      bullets: [
        "Contas a pagar e a receber, notas fiscais, extratos bancários, e conferência de caixas.",
        "Lançamento e conferência de documentos fiscais (NF-e, boletos, DANFEs); cadastro de produtos, fornecedores e clientes no ERP.",
        "Precificação e margens, relatórios de vendas e estoque. Documentei as atribuições do cargo para a contratação do substituto.",
      ],
    },
    {
      title: "Assistente de Correspondente Bancário (temporário)",
      org: "Leonardo Lacerda - Pitangueiras, SP",
      period: "03/2021 - 10/2021",
      bullets: [
        "Prospecção de clientes e primeiro contato para oferta de empréstimo consignado.",
        "Atendimento direto ao cliente: esclarecimento de dúvidas e acompanhamento, enquanto o correspondente cuidava da parte técnica com o banco (taxas, envio para aprovação).",
      ],
    },
  ],
  education: [
    "Engenharia de Software - Universidade de Ribeirão Preto (UNAERP) | 08/2023 - 07/2027 (previsão)",
    "Técnico em Administração - ETEC Prof. Idio Zucchi | Concluído em 06/2022",
    "Técnico em Desenvolvimento de Sistemas - ETEC Prof. Idio Zucchi | Concluído em 07/2020",
  ],
  skills: [
    {
      group: "Financeiro e notas fiscais",
      text: "contas a pagar e a receber, cobrança, conciliação bancária, conferência de caixa, fluxo de caixa e projeções, fechamento mensal, NF-e, NFC-e e notas fiscais de serviço, orçamentos, precificação e margens, negociação com fornecedores e adquirentes.",
    },
    {
      group: "Sistemas e dados",
      text: "ERP (Accesys e Mogo: cadastros, implantação e treinamento de usuários), Excel (fórmulas, controles e relatórios), VBA, Word, SQL, Power BI (introdutório), Python (básico), Next.js, React, TypeScript, PostgreSQL, Git.",
    },
    {
      group: "Processos",
      text: "levantamento de requisitos, documentação de processos, treinamento de usuários, Scrum e XP, inglês (leitura e compreensão).",
    },
  ],
  courses: [
    "Bootcamp Data Analytics com Power BI - Digital Innovation One (82 h)",
    "Inglês - Remington (288 h)",
  ],
};
