// Todo o texto do site. Fatos tirados de perfil.md e do CV (nada inventado).
export type Lang = 'pt' | 'en'
const B = import.meta.env.BASE_URL

export const links = {
  email: 'lsouzaborda@gmail.com',
  github: 'https://github.com/bordaleo',
  linkedin: 'https://www.linkedin.com/in/leoborda/',
  amorlize: 'https://amorlize.com.br',
}

/* Projetos: dados que não mudam com o idioma */
export const projectMedia: Record<string, { images: string[]; url?: string; repo?: string; tech: string[]; featured?: boolean }> = {
  amorlize: {
    images: [B + 'work/amorlize-1.webp', B + 'work/amorlize-2.webp', B + 'work/amorlize-3.webp', B + 'work/amorlize-4.webp'],
    url: links.amorlize,
    tech: ['Python', 'Django', 'JavaScript', 'PostgreSQL', 'Mercado Pago', 'Cloudinary', 'Sentry', 'GitHub Actions'],
    featured: true,
  },
  reembolsos: { images: [B + 'work/reembolsos-1.webp', B + 'work/reembolsos-2.webp'], repo: 'https://github.com/bordaleo/plataforma-reembolsos', tech: ['Python', 'Django', 'PostgreSQL', 'AWS S3', 'DocuSign', 'Gunicorn'] },
  avaliacoes: { images: [B + 'work/avaliacoes-1.webp'], tech: ['Python', 'JavaScript', 'PostgreSQL'] },
  ape: { images: [B + 'work/ape.svg'], repo: 'https://github.com/bordaleo/plataforma-rh', tech: ['Django', 'HTMX', 'Alpine.js', 'Celery', 'Redis', 'Docker'] },
  ledger: { images: [B + 'work/ledger.svg'], repo: 'https://github.com/bordaleo/jungle-gaming-backend', tech: ['Go', 'PostgreSQL', 'AWS SQS', 'Keycloak', 'Docker'] },
  agente: { images: [B + 'work/agente.svg'], repo: 'https://github.com/bordaleo/emporio-da-musica-agent', tech: ['Python', 'Gemini', 'pandas', 'pytest'] },
}

export const techStack = [
  'Python', 'Django', 'JavaScript', 'TypeScript', 'Node.js', 'React', 'Next.js', 'HTML5', 'CSS', 'Tailwind',
  'PostgreSQL', 'MySQL', 'SQL Server', 'Redis', 'Celery', 'Docker', 'AWS', 'Go', 'Git', 'GitHub',
]

const pt = {
  nav: { about: 'Sobre', whatIDo: 'O que eu faço', career: 'Carreira', work: 'Projetos', contact: 'Contato' },
  loader: ['iniciando leoborda.dev', 'carregando projetos', 'conectando ao banco', 'pronto'],
  hero: {
    hello: 'Olá! Eu sou',
    first: 'LEONARDO',
    last: 'BORDA',
    tagline: 'Backend · Full Stack · Produto',
    pre: 'Software',
    roles: ['DEVELOPER', 'BACKEND', 'FULL STACK'],
    hint: 'clique no personagem',
    scroll: 'role para baixo',
  },
  about: {
    title: 'Sobre mim',
    text: 'Sou desenvolvedor de software full stack com foco em backend. Transformo processos e ideias em sistemas em produção: modelo o domínio, construo APIs e interfaces, integro serviços externos e pagamentos, com integração contínua e monitoramento. Hoje, na Parceiros da Educação, atuo na plataforma de reembolsos e na plataforma de avaliações educacionais. Fora do trabalho, criei e mantenho o Amorlize, meu SaaS em produção. Em dezembro de 2026 concluo o bacharelado em Ciência da Computação na Universidade São Judas Tadeu.',
  },
  whatIDo: {
    title: ['O ', 'QUE', 'EU ', 'FAÇO'],
    desc: 'Descrição',
    skills: 'Skills & ferramentas',
    items: [
      {
        name: 'BACKEND & APIs',
        text: 'APIs REST, regras de negócio, autenticação, filas e integrações com serviços externos, com banco de dados bem modelado.',
        tags: ['Python', 'Django', 'DRF', 'Node.js', 'Celery', 'PostgreSQL'],
      },
      {
        name: 'FULL STACK & PRODUTO',
        text: 'Produtos web de ponta a ponta, do banco à interface: do Amorlize, criado do zero, às plataformas internas usadas no dia a dia.',
        tags: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTMX', 'Tailwind'],
      },
      {
        name: 'INFRA & DADOS',
        text: 'Deploy, containers, armazenamento em nuvem e dashboards que transformam dados em decisão. Base sólida de suporte e redes.',
        tags: ['Docker', 'AWS S3', 'Gunicorn', 'Git', 'Power BI', 'SQL'],
      },
    ],
  },
  career: {
    title: ['Minha carreira ', '&', 'experiência'],
    items: [
      {
        role: 'Estagiário · Gerência de Informática',
        org: 'CET-SP',
        when: ['2023 a', '2025'],
        text: 'Suporte técnico a usuários, diagnóstico de hardware, software e sistemas operacionais, e infraestrutura de rede: cabeamento, switches e roteadores.',
      },
      {
        role: 'Estagiário de desenvolvimento',
        org: 'Parceiros da Educação',
        when: ['2025 até', 'hoje'],
        text: 'Desenvolvimento de aplicações web e APIs. Construção técnica da Plataforma de Reembolsos e evolução da plataforma de avaliações que acompanha mais de 64 mil alunos e já processou mais de 50 mil gabaritos.',
      },
      {
        role: 'Fundador · Desenvolvedor Full Stack',
        org: 'Amorlize',
        when: ['2025 até', 'hoje'],
        text: 'SaaS criado do zero e em produção: Django e DRF, PostgreSQL, pagamentos com Mercado Pago, e-mails e QR Code automáticos, monitoramento com Sentry, CI e deploy contínuo.',
      },
    ],
  },
  work: {
    title: ['Meus ', 'Projetos'],
    featured: 'Principal',
    tech: 'Tecnologias',
    visit: 'Visitar o site',
    repo: 'Ver no GitHub',
    illustration: 'Ilustração · sistema interno',
    items: [
      {
        id: 'amorlize',
        title: 'Amorlize',
        kind: 'Produto próprio · SaaS',
        metrics: [
          { v: 'QR Code', l: 'link único por casal' },
          { v: 'Em produção', l: 'com Mercado Pago' },
        ],
        text: 'Plataforma para criar páginas personalizadas para casais: contador de tempo, galeria, quiz, música, carta de amor, link único e QR Code. Django e DRF no backend, JavaScript sem build no front, PostgreSQL, deploy no Render com CI no GitHub Actions.',
      },
      {
        id: 'reembolsos',
        title: 'Plataforma de Reembolsos',
        kind: 'Parceiros da Educação',
        metrics: [
          { v: '330+', l: 'reembolsos processados' },
          { v: 'DocuSign', l: 'assinatura integrada' },
          { v: 'Tempo real', l: 'status de pagamento' },
        ],
        text: 'Responsável pela construção técnica. Preenchimento automático, versão mobile, comprovantes no S3, assinatura via DocuSign e tour guiado. No ar desde junho de 2026.',
      },
      {
        id: 'avaliacoes',
        title: 'Plataforma de Avaliações',
        kind: 'Parceiros da Educação · Dados',
        metrics: [
          { v: '64 mil', l: 'alunos acompanhados' },
          { v: '176', l: 'escolas' },
          { v: '50 mil+', l: 'gabaritos processados' },
        ],
        text: 'Processamento de gabaritos e dashboards por município, escola e turma para acompanhar o aprendizado em redes de ensino.',
      },
      {
        id: 'ape',
        title: 'APE Talentos',
        kind: 'Parceiros da Educação · ATS',
        metrics: [
          { v: 'FSM', l: 'fluxo de candidatura' },
          { v: 'Assíncrono', l: 'Celery + Redis' },
        ],
        text: 'Sistema de recrutamento com etapas em máquina de estados, tarefas em segundo plano e interface reativa com HTMX e Alpine.js.',
      },
      {
        id: 'ledger',
        title: 'Ledger financeiro em Go',
        kind: 'Desafio técnico · Backend',
        metrics: [
          { v: 'Idempotente', l: 'transferências' },
          { v: '-race', l: 'testes concorrentes' },
        ],
        text: 'Carteira com ledger de partidas dobradas, idempotência, filas no SQS (LocalStack), autenticação com Keycloak e PL/pgSQL.',
      },
      {
        id: 'agente',
        title: 'Agente de IA',
        kind: 'Python · Agente com Gemini',
        metrics: [
          { v: 'Function calling', l: 'com Gemini' },
          { v: 'pytest', l: 'testes automatizados' },
        ],
        text: 'Assistente que consulta catálogo, lê PDFs e responde com dados reais chamando ferramentas em Python.',
      },
    ],
  },
  tech: { title: 'MINHAS TECNOLOGIAS', sub: 'Stack & ferramentas' },
  terminal: {
    title: 'Prefere a linha de comando?',
    sub: 'Digite help para ver os comandos ou faça uma pergunta sobre mim.',
    welcome: 'Bem-vindo ao leoborda.dev. Digite help para ver os comandos.',
    help: [
      'whoami      quem sou eu',
      'sobre       resumo profissional',
      'projetos    o que eu construí',
      'stack       tecnologias',
      'contato     como falar comigo',
      'github      abre meu GitHub',
      'linkedin    abre meu LinkedIn',
      'clear       limpa a tela',
      '',
      'Ou pergunte em português mesmo, ex.: "você sabe Docker?", "onde você trabalha?"',
    ],
    whoami: 'Leonardo Borda, desenvolvedor de software full stack com foco em backend. São Paulo, SP.',
    about: [
      'Desenvolvedor na Parceiros da Educação (plataformas de reembolsos e avaliações).',
      'Criador do Amorlize, SaaS em produção.',
      'Ciência da Computação na USJT, conclusão em dez/2026.',
      'Inglês avançado. Aberto a vagas remotas, híbridas ou presenciais em SP.',
    ],
    notFound: 'comando não encontrado:',
    askHint: 'Para perguntar, escreva uma frase, ex.: "qual sua formação?"',
    hire: 'Permissão concedida. Próximo passo: e-mail para',
    opening: 'abrindo',
  },
  contact: {
    title: 'CONTATO',
    email: 'Email',
    edu: 'Formação',
    eduText: 'Ciência da Computação · USJT',
    cv: 'Currículo',
    cvButton: 'Baixar PDF',
    cvFile: B + 'cv/Leonardo_Borda_Curriculo.pdf',
    cvEvent: 'download-curriculo-pt',
    social: 'Social',
    madeBy: ['Desenvolvido por', 'Leonardo Borda'],
  },
  ui: { theme: 'Alternar tema claro e escuro', lang: 'Idioma' },
}

const en: typeof pt = {
  nav: { about: 'About', whatIDo: 'What I do', career: 'Career', work: 'Work', contact: 'Contact' },
  loader: ['booting leoborda.dev', 'loading projects', 'connecting to database', 'ready'],
  hero: {
    hello: "Hi! I'm",
    first: 'LEONARDO',
    last: 'BORDA',
    tagline: 'Backend · Full Stack · Product',
    pre: 'Software',
    roles: ['DEVELOPER', 'BACKEND', 'FULL STACK'],
    hint: 'click the character',
    scroll: 'scroll down',
  },
  about: {
    title: 'About me',
    text: 'I am a full stack software developer focused on backend. I turn processes and ideas into systems in production: I model the domain, build APIs and interfaces, integrate external services and payments, with continuous integration and monitoring. Today, at Parceiros da Educação, I work on the reimbursement platform and the educational assessment platform. Outside work, I built and maintain Amorlize, my SaaS in production. In December 2026 I graduate with a Bachelor’s in Computer Science from Universidade São Judas Tadeu.',
  },
  whatIDo: {
    title: ['WHAT ', 'I', '', 'DO'],
    desc: 'Description',
    skills: 'Skills & tools',
    items: [
      {
        name: 'BACKEND & APIs',
        text: 'REST APIs, business rules, authentication, queues and integrations with external services, on top of a well-modeled database.',
        tags: ['Python', 'Django', 'DRF', 'Node.js', 'Celery', 'PostgreSQL'],
      },
      {
        name: 'FULL STACK & PRODUCT',
        text: 'End-to-end web products, from database to interface: from Amorlize, built from scratch, to internal platforms used every day.',
        tags: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTMX', 'Tailwind'],
      },
      {
        name: 'INFRA & DATA',
        text: 'Deployment, containers, cloud storage and dashboards that turn data into decisions. Solid background in IT support and networks.',
        tags: ['Docker', 'AWS S3', 'Gunicorn', 'Git', 'Power BI', 'SQL'],
      },
    ],
  },
  career: {
    title: ['My career ', '&', 'experience'],
    items: [
      {
        role: 'Intern · IT Department',
        org: 'CET-SP',
        when: ['2023 to', '2025'],
        text: 'User support, hardware, software and OS troubleshooting, and network infrastructure: cabling, switches and routers.',
      },
      {
        role: 'Development Intern',
        org: 'Parceiros da Educação',
        when: ['2025 to', 'now'],
        text: 'Web applications and APIs. Technical build of the Reimbursement Platform and evolution of the assessment platform that tracks over 64k students and has processed over 50k answer sheets.',
      },
      {
        role: 'Founder · Full Stack Developer',
        org: 'Amorlize',
        when: ['2025 to', 'now'],
        text: 'SaaS built from scratch and in production: Django and DRF, PostgreSQL, Mercado Pago payments, automated emails and QR codes, Sentry monitoring, CI and continuous deployment.',
      },
    ],
  },
  work: {
    title: ['My ', 'Work'],
    featured: 'Featured',
    tech: 'Technologies',
    visit: 'Visit the site',
    repo: 'View on GitHub',
    illustration: 'Illustration · internal system',
    items: [
      {
        id: 'amorlize',
        title: 'Amorlize',
        kind: 'Own product · SaaS',
        metrics: [
          { v: 'QR Code', l: 'unique link per couple' },
          { v: 'In production', l: 'with Mercado Pago' },
        ],
        text: 'Platform to create personalized pages for couples: time counter, gallery, quiz, song, love letter, unique link and QR code. Django and DRF backend, build-free JavaScript frontend, PostgreSQL, deployed on Render with CI on GitHub Actions.',
      },
      {
        id: 'reembolsos',
        title: 'Reimbursement Platform',
        kind: 'Parceiros da Educação',
        metrics: [
          { v: '330+', l: 'reimbursements processed' },
          { v: 'DocuSign', l: 'built-in signatures' },
          { v: 'Real time', l: 'payment status' },
        ],
        text: 'I led the technical build. Auto-fill, mobile version, receipts on S3, DocuSign signatures and a guided tour. Live since June 2026.',
      },
      {
        id: 'avaliacoes',
        title: 'Assessment Platform',
        kind: 'Parceiros da Educação · Data',
        metrics: [
          { v: '64k', l: 'students tracked' },
          { v: '176', l: 'schools' },
          { v: '50k+', l: 'answer sheets' },
        ],
        text: 'Answer-sheet processing and dashboards by city, school and class to track learning across school networks.',
      },
      {
        id: 'ape',
        title: 'APE Talentos',
        kind: 'Parceiros da Educação · ATS',
        metrics: [
          { v: 'FSM', l: 'application flow' },
          { v: 'Async', l: 'Celery + Redis' },
        ],
        text: 'Recruiting system with state-machine stages, background tasks and a reactive UI with HTMX and Alpine.js.',
      },
      {
        id: 'ledger',
        title: 'Financial ledger in Go',
        kind: 'Technical challenge · Backend',
        metrics: [
          { v: 'Idempotent', l: 'transfers' },
          { v: '-race', l: 'concurrency tests' },
        ],
        text: 'Wallet with a double-entry ledger, idempotency, SQS queues (LocalStack), Keycloak auth and PL/pgSQL.',
      },
      {
        id: 'agente',
        title: 'AI agent',
        kind: 'Python · Gemini agent',
        metrics: [
          { v: 'Function calling', l: 'with Gemini' },
          { v: 'pytest', l: 'automated tests' },
        ],
        text: 'Assistant that queries a catalog, reads PDFs and answers with real data by calling Python tools.',
      },
    ],
  },
  tech: { title: 'MY TECH STACK', sub: 'Stack & tools' },
  terminal: {
    title: 'Prefer the command line?',
    sub: 'Type help to see the commands or ask me a question.',
    welcome: 'Welcome to leoborda.dev. Type help to see the commands.',
    help: [
      'whoami      who I am',
      'about       professional summary',
      'projects    what I built',
      'stack       technologies',
      'contact     how to reach me',
      'github      opens my GitHub',
      'linkedin    opens my LinkedIn',
      'clear       clears the screen',
      '',
      'Or just ask in plain English, e.g. "do you know Docker?", "where do you work?"',
    ],
    whoami: 'Leonardo Borda, full stack software developer focused on backend. São Paulo, Brazil.',
    about: [
      'Developer at Parceiros da Educação (reimbursement and assessment platforms).',
      'Creator of Amorlize, a SaaS in production.',
      'B.Sc. Computer Science at USJT, graduating Dec 2026.',
      'Advanced English. Open to remote, hybrid or on-site roles.',
    ],
    notFound: 'command not found:',
    askHint: 'To ask something, type a sentence, e.g. "what is your education?"',
    hire: 'Permission granted. Next step: email',
    opening: 'opening',
  },
  contact: {
    title: 'CONTACT',
    email: 'Email',
    edu: 'Education',
    eduText: 'B.Sc. Computer Science · USJT',
    cv: 'Resume',
    cvButton: 'Download PDF',
    cvFile: B + 'cv/Leonardo_Borda_Resume.pdf',
    cvEvent: 'download-resume-en',
    social: 'Social',
    madeBy: ['Designed and built by', 'Leonardo Borda'],
  },
  ui: { theme: 'Toggle light and dark theme', lang: 'Language' },
}

export const content = { pt, en }
export type Content = typeof pt
