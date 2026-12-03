/*
  =====================================================================
  CONTEÚDO DO PORTFÓLIO  -  edite só este arquivo.
  Salve, e abra o index.html (ou publique no GitHub) para ver a mudança.

  Dicas:
  - Para esconder um bloco, apague o item da lista ou deixe o campo vazio "".
  - "link" é opcional em projetos; se vazio, o botão não aparece.
  - "curriculo": coloque o nome do PDF que estiver na mesma pasta, ex: "curriculo.pdf".
  - Mantenha as aspas e as vírgulas entre os itens.
  =====================================================================
*/
window.PORTFOLIO = {
  site: {
    titulo: "João Victor de Souza Pereira | Economista e Analista de Dados",
    descricao: "Portfólio de João Victor de Souza Pereira: economista, analista de dados em educação e desenvolvedor de produtos web."
  },

  perfil: {
    nome: "João Victor de Souza Pereira",
    cargo: "Economista · Analista de Dados · Desenvolvedor Web",
    frase: "",
    local: "Ceará, Brasil",
    foto: "images/foto.jpg",  // deixe "" para mostrar as iniciais
    iniciais: "JV",
    disponivel: "",
    curriculo: ""        // ex: "curriculo.pdf"
  },

  contato: {
    email: "joaovictordesouza123.9@gmail.com",
    telefone: "(88) 9 8894-1408",
    whatsapp: "https://wa.link/zbasfa",
    instagram: "https://www.instagram.com/joaovictorpereira953/",
    linkedin: "https://www.linkedin.com/in/jo%C3%A3o-victor-de-souza-pereira-0421b2262/",
    github: "https://github.com/joao123-sketch",
    site: "https://joao123-sketch.github.io/portifolio/",
    // Endereço: edite aqui (rua, número, bairro, CEP). Aparece no site e no currículo exportado.
    endereco: "Guaraciaba do Norte, Ceará, Brasil"
  },

  // Resumo curto usado no currículo exportado
  resumo: "Economista pela Universidade Federal do Ceará e analista de dados no Centro Lemann (Monitoramento e Avaliação). Trabalho com bases educacionais, indicadores, pipelines em R e Python, painéis em Power BI e sistemas web próprios em React, TypeScript e Supabase. Experiência prévia em finanças e pesquisa aplicada em economia da educação.",

  sobre: [
    "Sou economista pela Universidade Federal do Ceará (Campus Sobral) e analista de dados no Centro Lemann, na equipe de Monitoramento e Avaliação de programas de gestão educacional em municípios parceiros.",
    "No dia a dia, coleto e consolido bases de redes de ensino, construo indicadores, índices e rubricas, automatizo pipelines em Python e R e entrego painéis e relatórios para secretarias, supervisores e diretores.",
    "Também desenho e publico sistemas completos, do banco de dados à interface: acompanhamento escolar com visitas e relatórios, agendamento online com cobrança por Pix, aplicativo de corridas e finanças pessoais com assistente de IA.",
    "Minha formação em Economia vem com pesquisa aplicada (educação, saúde e segurança), docência como monitor e uma base prévia em finanças, com fluxo de caixa, conciliação e automações em Excel."
  ],

  // Lista "O que eu faço" (aparece abaixo do texto do Sobre; apague os itens para esconder)
  sobreLista: [
    "Coleta, limpeza e integração de bases (MySQL, PostgreSQL, BigQuery, APIs, Censo Escolar, SAEB, IBGE)",
    "Pipelines ETL e automação de rotinas em Python e R",
    "Painéis e relatórios em Power BI, Looker Studio, Tableau, Metabase e Streamlit",
    "Estatística e econometria: regressão, diferenças-em-diferenças, análise multivariada e espacial (QGIS)",
    "Monitoramento e avaliação de programas e políticas públicas, com indicadores e rubricas",
    "Sistemas web com React, TypeScript e Supabase, com autenticação e regras de acesso",
    "IA generativa aplicada: ferramentas de consulta de indicadores e assistentes de apoio à análise",
    "Boas práticas: versionamento com Git, LGPD e documentação dos dados"
  ],

  numeros: [
    { valor: "~100", rotulo: "redes com relatório personalizado", desc: "Antes levava cerca de 2 semanas; hoje, minutos.", semCurriculo: true },
    { valor: "+5", rotulo: "bases educacionais integradas por API", desc: "Saeb, Ideb, VAAR, Fundeb, Sinopse e outras.", semCurriculo: true },
    { valor: "3", rotulo: "produtos próprios", desc: "SuaAgenda, Simbora Car e gestão financeira com IA." },
    { valor: "5", rotulo: "ferramentas de BI", desc: "Power BI, Tableau, Looker Studio, Streamlit e Metabase." },
    { valor: "9", rotulo: "projetos abertos no GitHub", desc: "Ferramentas e sistemas com código aberto.", semCurriculo: true },
    { valor: "6", rotulo: "experiências", desc: "Educação, pesquisa, finanças e dados.", semCurriculo: true }
  ],

  competencias: [
    { grupo: "Linguagens e dados", itens: ["SQL (MySQL, PostgreSQL, BigQuery)", "Python (pandas)", "R (tidyverse)", "Git e GitHub", "Excel avançado"] },
    { grupo: "Métodos", itens: ["Estatística aplicada", "Regressão", "Diferenças-em-diferenças", "Análise multivariada e espacial", "DEA", "Revisão sistemática"] },
    { grupo: "Visualização", itens: ["Power BI", "Tableau", "Looker Studio", "Streamlit", "Metabase"] },
    { grupo: "Produtos web", itens: ["React", "TypeScript", "Supabase", "Automação e ETL", "IA generativa aplicada"] },
    { grupo: "Bases que domino", itens: ["Censo Escolar", "SAEB", "IDEB", "IBGE", "Setores censitários"] }
  ],

  // Produtos próprios (destaque)
  produtos: [
    {
      nome: "SuaAgenda",
      tag: "Agendamento online",
      texto: "Sistema de agendamento para profissionais e pequenos negócios: página de reserva por link, controle de horários e serviços e painel de gestão para o dono do negócio.",
      tecnologias: ["React", "TypeScript", "Supabase"],
      imagens: ["images/suaagenda-reserva.webp", "images/suaagenda-painel.webp"],
      link: "",
      rotuloLink: "Ver projeto"
    },
    {
      nome: "Simbora Car",
      tag: "Mobilidade",
      texto: "Aplicativo de corrida de carro e moto, entrega e viagem entre cidades, com fluxos de passageiro e motorista, acompanhamento de corridas, cálculo de preço e painel administrativo.",
      tecnologias: ["React", "TypeScript", "Supabase"],
      logo: "images/simbora-logo.png",
      link: "https://github.com/joao123-sketch/simbora_taxi",
      rotuloLink: "Ver código no GitHub"
    },
    {
      nome: "Gestão Financeira com IA",
      tag: "Finanças pessoais",
      texto: "Aplicativo que usa inteligência artificial para registrar e categorizar receitas e despesas a partir de mensagens em linguagem natural, com painéis por período e categoria.",
      tecnologias: ["IA generativa", "Automação", "Dashboards"],
      logo: "images/gestao-financeira-icone.png",
      link: "",
      rotuloLink: "Ver projeto"
    }
  ],

  experiencia: [
    {
      cargo: "Analista de Dados · Monitoramento e Avaliação",
      organizacao: "Centro Lemann de Liderança para Equidade na Educação",
      periodo: "2025 – atual",
      obs: "Estagiário em 2025; analista CLT desde julho de 2026.",
      itens: [
        "Coleta, limpeza e consolidação de bases educacionais brasileiras e internacionais (MySQL, PostgreSQL, APIs e sistemas de redes de ensino), com pipelines ETL em Python e R.",
        "Indicadores, índices, rubricas e relatórios técnicos para monitorar e avaliar programas em municípios parceiros.",
        "Sistema de acompanhamento escolar (React, TypeScript e Supabase): supervisores registram visitas com roteiros estruturados e a plataforma gera painéis e relatórios para secretarias e diretores.",
        "Participação na construção de uma ferramenta de IA para consultar e comparar indicadores nas escalas municipal, estadual e escolar."
      ]
    },
    {
      cargo: "Analista de Dados",
      organizacao: "IBPAD · Centro de Inovação em Ciência de Dados",
      periodo: "out/2025 – jun/2026",
      obs: "",
      itens: [
        "Extração e modelagem de dados em SQL e BigQuery; análises descritivas e regressões em projetos do setor financeiro.",
        "Dashboards automatizados em Looker Studio e Power BI e relatórios com storytelling analítico."
      ]
    },
    {
      cargo: "Assistente de Pesquisa",
      organizacao: "LEPES · Laboratório de Estudos e Pesquisas em Economia Social (FEA-RP/USP)",
      periodo: "out/2024 – 2025",
      obs: "",
      itens: [
        "Pesquisa longitudinal sobre o paradoxo sobralense: coorte da rede municipal de Sobral (CE) do 5º ano do Ensino Fundamental (2018) ao fim do Ensino Médio (2025).",
        "Tabulação e análise dos dados de 2024, apoio à coleta de 2025 e padronização das bases em R e Python, em conformidade com a LGPD."
      ]
    },
    {
      cargo: "Bolsista PID (monitoria)",
      organizacao: "Universidade Federal do Ceará",
      periodo: "2023 – 2024",
      obs: "",
      itens: [
        "Monitoria de Cálculo, Microeconomia e Macroeconomia, com aulas presenciais e remotas e atendimento individual."
      ]
    },
    {
      cargo: "Financeiro",
      organizacao: "Sólita Assessoria Contábil",
      periodo: "jan/2023 – out/2024",
      obs: "",
      itens: [
        "Fluxo de caixa, conciliação bancária, contas a pagar e a receber e notas fiscais, com liderança dos setores de BPO e financeiro da área imobiliária.",
        "Relatórios financeiros e automações em Excel."
      ]
    },
    {
      cargo: "Estagiário de finanças",
      organizacao: "Farmácia São Lucas",
      periodo: "2022",
      obs: "",
      itens: [
        "Fluxo de caixa, contas a pagar e a receber, conciliação bancária e controle de estoque."
      ]
    }
  ],

  pesquisas: [
    { titulo: "Ensino Médio em Tempo Integral", texto: "Painel longitudinal com microdados do Censo Escolar, identificando o ano de adesão de cada escola e comparando a proficiência antes e depois por diferenças-em-diferenças." },
    { titulo: "Indicador territorial de oferta educacional", texto: "Integração de Censo Escolar, SAEB e setores censitários do IBGE, com análise multivariada e espacial (Moran, LISA)." },
    { titulo: "Ceará × Pernambuco", texto: "Estudo comparativo de resultados educacionais no Ensino Fundamental, apresentado em encontro acadêmico da UFC." },
    { titulo: "Eficiência em saúde pública", texto: "Ranqueamento dos estados por Análise Envoltória de Dados (DEA)." },
    { titulo: "TCC", texto: "Revisão sistemática (protocolo PRISMA) sobre preditores da criminalidade juvenil em estudos longitudinais." }
  ],

  // Outros projetos (repositórios públicos do GitHub). "repo" é o nome do repositório.
  outros: [
    { nome: "Sistema de gestão de atividades", texto: "Plataforma para registrar atividades, indicadores e marcos de programas, com painéis de acompanhamento.", repo: "sistema_gestao_micro_cl" },
    { nome: "Gestão de barbearias", texto: "Reservas online, agenda dos profissionais e controle do negócio.", repo: "barbearia_app" },
    { nome: "Trail: gestão de rotina", texto: "Sistema para organizar rotina, tarefas e hábitos.", repo: "trail" },
    { nome: "Registro de visitantes", texto: "Coleta e acompanhamento de visitantes em eventos de uma igreja, com lista e indicadores.", repo: "visitantes_adtc" },
    { nome: "Gerador de slides automatizado", texto: "Monta slides de aulas da escola dominical a partir de texto, em Python.", repo: "slides_umadeg" },
    { nome: "Transcrição de reuniões", texto: "Transcreve e descreve vídeos de reuniões para gerar registros escritos, em Python.", repo: "transcritor_videos" },
    { nome: "Sistema de formação com IA", texto: "Trilha de formação de colaboradores para o uso do Claude no trabalho.", repo: "sistema_formacao" },
    { nome: "Mesa de mixagem", texto: "Sistema web para manipulação e mixagem de som.", repo: "mixing_console" },
    { nome: "Conversor de vídeos e músicas", texto: "Ferramenta em Python para converter mídia entre formatos.", repo: "conversor_youtube" }
  ],

  formacao: [
    { titulo: "Bacharelado em Ciências Econômicas", local: "Universidade Federal do Ceará, Campus Sobral", periodo: "2022 – 2026" }
  ],

  cursos: [
    "Economia da Educação · UFC",
    "Linguagem R · UFC",
    "QGIS · UFC",
    "Banco de Dados e SQL · Udemy",
    "Python e RPA · Udemy",
    "Git e GitHub · Udemy",
    "Power BI · Fundação Bradesco",
    "LGPD · LEPES"
  ]
};
