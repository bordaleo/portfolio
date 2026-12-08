# leoborda.dev

Portfólio 3D do **Leonardo Borda**, desenvolvedor de software full stack com foco em backend.

Um avatar 3D meu digita num notebook, acena quando você clica e segue o cursor com o olhar. Ao rolar a página aparecem minha carreira, meus projetos, as tecnologias que uso e um terminal que responde perguntas sobre mim.

[LinkedIn](https://www.linkedin.com/in/leoborda/) · [GitHub](https://github.com/bordaleo) · [Amorlize](https://amorlize.com.br) · lsouzaborda@gmail.com

---

## Sobre mim

Transformo processos e ideias em sistemas que rodam em produção. Modelo o domínio, construo APIs e interfaces e integro serviços externos e pagamentos, com integração contínua e monitoramento.

- **Parceiros da Educação** (2025 até hoje): fiz a construção técnica da Plataforma de Reembolsos, que está no ar desde junho de 2026 e já processou mais de 330 reembolsos. Também evoluo a plataforma de avaliações educacionais, que acompanha mais de 64 mil alunos em 176 escolas e já processou mais de 50 mil gabaritos.
- **Amorlize** (2025 até hoje): SaaS que criei do zero e mantenho em produção. Usa Django e DRF, PostgreSQL, pagamentos com Mercado Pago, Sentry e CI no GitHub Actions.
- **CET-SP** (2023 a 2025): estágio na Gerência de Informática, com suporte técnico e infraestrutura de rede.
- **Formação:** bacharelado em Ciência da Computação na Universidade São Judas Tadeu. Concluo em dezembro de 2026.
- **Idiomas:** inglês avançado e espanhol básico.

**Stack principal:** Python, Django, JavaScript, TypeScript, Node.js, React, Next.js, PostgreSQL, Redis, Celery, Docker, AWS e Go.

Estou aberto a vagas de desenvolvedor júnior ou pleno, em backend ou full stack: remoto, híbrido ou presencial em São Paulo.

---

## O que tem no portfólio

- **Avatar 3D:** modelo gerado a partir de fotos minhas, com rig e animações do Mixamo: digitando, parado e acenando. Ele pisca e vira a cabeça seguindo o cursor.
- **Mesa:** notebook com adesivos, monitor com um terminal que roda comandos animados, caneca e um bonequinho do Claude.
- **Seções:** Sobre mim, O que eu faço, Carreira, Projetos (carrossel com prints reais), Tecnologias e Contato.
- **Terminal interativo:** aceita comandos (`help`, `whoami`, `projetos`, `stack`, `contato`, `sudo contratar`). Também responde perguntas livres como "você sabe Docker?" ou "quando você se forma?", usando uma base de conhecimento que roda só no navegador.
- **Português e inglês**, tema claro e escuro, e rolagem suave com animações.

## Tecnologias do site

React 19, TypeScript, Vite, Three.js com React Three Fiber e drei, GSAP (ScrollTrigger) e Lenis.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
```

## Estrutura

| Caminho | O que tem |
|---|---|
| `src/content.ts` | Todo o texto do site em PT e EN, projetos, links e tecnologias |
| `src/knowledge.ts` | Base de conhecimento que o terminal usa para responder perguntas |
| `src/components/` | Seções da página, carrossel de projetos e terminal |
| `src/three/` | Cena 3D: avatar (`AvatarGLB.tsx`), mesa e notebook (`Desk.tsx`) |
| `public/models/avatar.glb` | Avatar com esqueleto e animações |
| `public/work/` | Imagens dos projetos |

Para mudar um texto, edite `src/content.ts`. Para ensinar uma resposta nova ao terminal, acrescente um tópico em `src/knowledge.ts`.

## Deploy

É um site estático: build com `npm run build`, pasta `dist`. Pode ser hospedado de graça na Vercel, na Netlify ou no Cloudflare Pages.

---

Inspirado em devmachado.com.br e moncy.dev. Nenhum código ou asset desses sites foi usado.
