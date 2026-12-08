/*
 * Base de conhecimento do terminal: responde perguntas livres sobre o Leonardo.
 * Tudo roda no navegador (sem servidor nem IA paga): a pergunta é normalizada e
 * comparada com palavras-chave. Só fatos públicos, tirados de perfil.md e do CV.
 */
import type { Lang } from './content'
import { links } from './content'

type Answer = Record<Lang, string[]>
type Topic = { keys: string[]; a: Answer }

export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9.+#\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const topics: Topic[] = [
  {
    keys: ['quem e', 'quem voce', 'who are', 'who is', 'apresente', 'introduce', 'fale sobre voce', 'about you', 'leonardo', 'leo'],
    a: {
      pt: [
        'Sou o Leonardo Borda, desenvolvedor de software full stack com foco em backend, de São Paulo.',
        'Trabalho na Parceiros da Educação e criei o Amorlize, meu SaaS em produção.',
      ],
      en: [
        'I am Leonardo Borda, a full stack software developer focused on backend, based in São Paulo.',
        'I work at Parceiros da Educação and built Amorlize, my SaaS in production.',
      ],
    },
  },
  {
    keys: ['onde mora', 'mora', 'cidade', 'where do you live', 'live in', 'based', 'localizacao', 'location', 'sao paulo'],
    a: {
      pt: ['Moro em São Paulo, SP. Topo trabalho remoto, híbrido ou presencial em SP, e também mudar de cidade.'],
      en: ['I live in São Paulo, Brazil. Open to remote, hybrid or on-site work in São Paulo, and to relocating.'],
    },
  },
  {
    keys: ['formacao', 'faculdade', 'graduacao', 'curso', 'estuda', 'universidade', 'usjt', 'sao judas', 'education', 'degree', 'college', 'university', 'study', 'graduate', 'forma'],
    a: {
      pt: ['Bacharelado em Ciência da Computação na Universidade São Judas Tadeu (USJT), de 2023 a 2026. Me formo agora em dezembro de 2026.'],
      en: ['Bachelor’s in Computer Science at Universidade São Judas Tadeu (USJT), 2023 to 2026. I graduate in December 2026.'],
    },
  },
  {
    keys: ['experiencia', 'trabalha', 'trabalho', 'emprego', 'carreira', 'empresa', 'cargo', 'experience', 'work', 'job', 'career', 'company'],
    a: {
      pt: [
        '2025 até hoje: desenvolvedor (estágio) na Parceiros da Educação. Fiz a construção técnica da Plataforma de Reembolsos e evoluo a plataforma de avaliações (64 mil+ alunos, 50 mil+ gabaritos).',
        '2025 até hoje: fundador e dev full stack do Amorlize, SaaS em produção.',
        '2023 a 2025: estágio na Gerência de Informática da CET-SP, com suporte técnico e redes.',
      ],
      en: [
        '2025 to now: developer (internship) at Parceiros da Educação. Technical build of the Reimbursement Platform and evolution of the assessment platform (64k+ students, 50k+ answer sheets).',
        '2025 to now: founder and full stack dev of Amorlize, a SaaS in production.',
        '2023 to 2025: IT internship at CET-SP, doing tech support and networking.',
      ],
    },
  },
  {
    keys: ['parceiros', 'reembolso', 'reimbursement', 'docusign'],
    a: {
      pt: [
        'Na Parceiros da Educação fui responsável pela construção técnica da Plataforma de Reembolsos, no ar desde junho de 2026:',
        'preenchimento automático, versão mobile, comprovantes no S3, assinatura via DocuSign, status de pagamento em tempo real e tour guiado. Já são 330+ reembolsos processados.',
      ],
      en: [
        'At Parceiros da Educação I led the technical build of the Reimbursement Platform, live since June 2026:',
        'auto-fill, mobile version, receipts on S3, DocuSign signatures, real-time payment status and a guided tour. 330+ reimbursements processed so far.',
      ],
    },
  },
  {
    keys: ['avaliac', 'gabarito', 'prova', 'aluno', 'escola', 'assessment', 'student', 'school'],
    a: {
      pt: ['Na plataforma de avaliações educacionais trabalho com processamento de gabaritos e dashboards por município, escola e turma: 64 mil+ alunos, 176 escolas e 50 mil+ gabaritos processados.'],
      en: ['On the educational assessment platform I work on answer-sheet processing and dashboards by city, school and class: 64k+ students, 176 schools and 50k+ answer sheets processed.'],
    },
  },
  {
    keys: ['amorlize', 'saas', 'produto proprio', 'side project', 'own product'],
    a: {
      pt: [
        'O Amorlize é meu SaaS, criado do zero e em produção: páginas personalizadas para casais, com contador, galeria, quiz, música, carta, link único e QR Code.',
        `Django e DRF, PostgreSQL, pagamentos com Mercado Pago, Sentry e CI no GitHub Actions. Veja em ${links.amorlize}`,
      ],
      en: [
        'Amorlize is my SaaS, built from scratch and in production: personalized pages for couples, with a time counter, gallery, quiz, song, letter, unique link and QR code.',
        `Django and DRF, PostgreSQL, Mercado Pago payments, Sentry and CI on GitHub Actions. See ${links.amorlize}`,
      ],
    },
  },
  {
    keys: ['projeto', 'portfolio', 'construiu', 'fez', 'projects', 'built', 'made'],
    a: {
      pt: ['Principais: Amorlize (SaaS), Plataforma de Reembolsos, Plataforma de Avaliações, APE Talentos (ATS em Django e HTMX), ledger financeiro em Go e um agente de IA com Gemini. Digite "projetos" para a lista.'],
      en: ['Highlights: Amorlize (SaaS), Reimbursement Platform, Assessment Platform, APE Talentos (ATS in Django and HTMX), a financial ledger in Go and an AI agent with Gemini. Type "projects" for the list.'],
    },
  },
  {
    keys: ['backend', 'frontend', 'full stack', 'fullstack', 'foco', 'especialidade', 'focus', 'specialty'],
    a: {
      pt: ['Sou full stack com foco em backend: modelo o domínio, construo APIs e interfaces e integro serviços externos e pagamentos. No front uso React, Next.js, HTMX e JavaScript puro.'],
      en: ['I am full stack with a backend focus: I model the domain, build APIs and interfaces, and integrate external services and payments. On the front I use React, Next.js, HTMX and plain JavaScript.'],
    },
  },
  {
    keys: ['ingles', 'idioma', 'lingua', 'english', 'language', 'espanhol', 'spanish'],
    a: {
      pt: ['Inglês avançado e espanhol básico.'],
      en: ['Advanced English and basic Spanish.'],
    },
  },
  {
    keys: ['disponib', 'comecar', 'inicio', 'vaga', 'contrat', 'remoto', 'hibrido', 'presencial', 'clt', 'pj', 'available', 'start', 'hire', 'hiring', 'remote', 'hybrid', 'open to', 'oportunidade', 'opportunit'],
    a: {
      pt: [
        'Estou aberto a vagas de desenvolvedor júnior ou pleno (backend ou full stack), com início imediato.',
        `Remoto, híbrido ou presencial em SP. Me chama em ${links.email}`,
      ],
      en: [
        'I am open to junior or mid-level developer roles (backend or full stack), available to start right away.',
        `Remote, hybrid or on-site in São Paulo. Reach me at ${links.email}`,
      ],
    },
  },
  {
    keys: ['salario', 'pretensao', 'remuneracao', 'quanto cobra', 'salary', 'compensation', 'rate'],
    a: {
      pt: [`Prefiro conversar sobre isso direto com você, conforme a vaga. Me escreva em ${links.email}`],
      en: [`I prefer to discuss that directly, depending on the role. Write to me at ${links.email}`],
    },
  },
  {
    keys: ['contato', 'email', 'e mail', 'falar com', 'linkedin', 'github', 'contact', 'reach', 'talk'],
    a: {
      pt: [`email ${links.email}`, `linkedin ${links.linkedin}`, `github ${links.github}`],
      en: [`email ${links.email}`, `linkedin ${links.linkedin}`, `github ${links.github}`],
    },
  },
  {
    keys: ['hobby', 'hobbies', 'gosta', 'tempo livre', 'free time', 'fun', 'like to', 'gosto'],
    a: {
      pt: ['Fora do trabalho, gosto de construir produtos próprios. Foi assim que nasceu o Amorlize.'],
      en: ['Outside work I like building my own products. That is how Amorlize was born.'],
    },
  },
  {
    keys: ['por que', 'porque contratar', 'diferencial', 'why hire', 'why should', 'why you', 'strength', 'ponto forte'],
    a: {
      pt: [
        'Já coloquei sistemas reais em produção e cuido deles de ponta a ponta: do banco à interface, com pagamentos, integrações e monitoramento.',
        'Na Parceiros, a plataforma que construí é usada todo dia por gente de verdade. E o Amorlize mostra que consigo tirar um produto do zero sozinho.',
      ],
      en: [
        'I have shipped real systems to production and own them end to end: from database to interface, with payments, integrations and monitoring.',
        'At Parceiros, the platform I built is used every day by real people. And Amorlize shows I can take a product from zero on my own.',
      ],
    },
  },
]

// tecnologias: onde ele usou cada uma (para "você sabe X?")
type Tech = { names: string[]; label: string; where: Answer }
const W = (pt: string, en: string): Answer => ({ pt: [pt], en: [en] })
const techs: Tech[] = [
  { names: ['python'], label: 'Python', where: W('no trabalho (Parceiros), no Amorlize e no agente de IA com Gemini', 'at work (Parceiros), on Amorlize and on the Gemini AI agent') },
  { names: ['django', 'drf', 'django rest'], label: 'Django / DRF', where: W('na Plataforma de Reembolsos e no APE Talentos (trabalho) e no Amorlize', 'on the Reimbursement Platform and APE Talentos (work) and on Amorlize') },
  { names: ['fastapi', 'flask'], label: 'FastAPI / Flask', where: W('meu dia a dia em APIs Python é Django e DRF, e os conceitos se transferem direto', 'my day-to-day Python APIs are Django and DRF, and the concepts carry over directly') },
  { names: ['javascript', ' js '], label: 'JavaScript', where: W('no front do Amorlize e das plataformas da Parceiros', 'on the Amorlize frontend and the Parceiros platforms') },
  { names: ['typescript', ' ts '], label: 'TypeScript', where: W('em projetos com Next.js e Prisma e neste portfólio', 'in Next.js and Prisma projects and in this portfolio') },
  { names: ['react'], label: 'React', where: W('em projetos próprios e neste portfólio (React + Three.js)', 'in my own projects and in this portfolio (React + Three.js)') },
  { names: ['next'], label: 'Next.js', where: W('em projetos próprios com App Router, Prisma e PostgreSQL', 'in my own projects with App Router, Prisma and PostgreSQL') },
  { names: ['node'], label: 'Node.js', where: W('em projetos próprios e ferramentas', 'in my own projects and tooling') },
  { names: ['postgres', 'sql', 'banco de dados', 'database'], label: 'PostgreSQL / SQL', where: W('em produção na Parceiros e no Amorlize; também MySQL e SQL Server', 'in production at Parceiros and on Amorlize; also MySQL and SQL Server') },
  { names: ['docker', 'container'], label: 'Docker', where: W('no APE Talentos, no ledger em Go e em projetos próprios', 'on APE Talentos, the Go ledger and my own projects') },
  { names: ['aws', 's3', 'sqs', 'cloud', 'nuvem'], label: 'AWS', where: W('S3 em produção na Plataforma de Reembolsos e SQS no ledger em Go', 'S3 in production on the Reimbursement Platform and SQS on the Go ledger') },
  { names: ['redis', 'celery', 'fila', 'queue', 'rabbit', 'kafka'], label: 'Filas (Celery, Redis, SQS)', where: W('Celery com Redis no APE Talentos e SQS no ledger em Go', 'Celery with Redis on APE Talentos and SQS on the Go ledger') },
  { names: [' go ', 'golang'], label: 'Go', where: W('num ledger financeiro com PostgreSQL, SQS, Keycloak, idempotência e testes com -race', 'on a financial ledger with PostgreSQL, SQS, Keycloak, idempotency and -race tests') },
  { names: ['htmx', 'alpine'], label: 'HTMX / Alpine.js', where: W('no APE Talentos, o ATS da Parceiros', 'on APE Talentos, the Parceiros ATS') },
  { names: [' ia ', ' ai ', 'llm', 'gemini', 'openai', 'gpt', 'langchain', 'agente', 'agent', 'inteligencia artificial'], label: 'IA / LLMs', where: W('num agente com Gemini (function calling) que consulta catálogo e lê PDFs', 'on a Gemini agent (function calling) that queries a catalog and reads PDFs') },
  { names: ['pagamento', 'payment', 'mercado pago', 'stripe'], label: 'Pagamentos', where: W('Mercado Pago no Amorlize, em produção', 'Mercado Pago on Amorlize, in production') },
  { names: [' git ', ' ci ', 'github actions', 'ci cd'], label: 'Git / CI', where: W('em todos os projetos, com CI no GitHub Actions', 'on every project, with CI on GitHub Actions') },
  { names: ['three', '3d', 'webgl'], label: 'Three.js', where: W('neste portfólio, com React Three Fiber e GSAP', 'in this portfolio, with React Three Fiber and GSAP') },
  { names: [' java '], label: 'Java', where: W('em projetos da faculdade (nível básico)', 'in college projects (basic level)') },
  { names: ['c#', 'csharp', '.net '], label: 'C#', where: W('conhecimento básico, da faculdade', 'basic knowledge, from college') },
  { names: ['rede', 'network', 'suporte', 'support', 'hardware', 'infra'], label: 'Suporte e redes', where: W('2 anos na CET-SP com suporte técnico, cabeamento, switches e roteadores', '2 years at CET-SP doing tech support, cabling, switches and routers') },
]

export function answer(q: string, lang: Lang): string[] | null {
  const n = ` ${norm(q)} `
  const hits = techs.filter((t) => t.names.some((k) => n.includes(k)))
  if (hits.length) {
    const yes = lang === 'pt' ? 'Sim' : 'Yes'
    return hits.slice(0, 4).map((t) => `${yes}, ${t.label}: ${t.where[lang][0]}.`)
  }
  let best: Topic | null = null
  let score = 0
  for (const t of topics) {
    const s = t.keys.reduce((acc, k) => acc + (n.includes(k) ? k.length : 0), 0)
    if (s > score) {
      score = s
      best = t
    }
  }
  return best ? best.a[lang] : null
}

export const fallback: Answer = {
  pt: [
    'Ainda não sei responder isso.',
    'Tente perguntar sobre experiência, formação, Amorlize, tecnologias (ex.: "você sabe Django?"), disponibilidade ou contato.',
    `Ou me escreva direto: ${links.email}`,
  ],
  en: [
    'I can’t answer that one yet.',
    'Try asking about experience, education, Amorlize, technologies (e.g. "do you know Django?"), availability or contact.',
    `Or write to me directly: ${links.email}`,
  ],
}
