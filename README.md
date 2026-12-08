# leoborda.dev

Portfólio do Leonardo Borda. React + Vite + React Three Fiber + GSAP (ScrollTrigger) + Lenis.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

## Estrutura
- `src/content.ts`: todo o texto em PT/EN (sobre, o que eu faço, carreira, projetos, tecnologias, contato) e a lista de imagens/tecnologias de cada projeto. Editar aqui.
- `public/work/`: imagens dos projetos. `amorlize-*.webp` são prints reais do site; os `.svg` são ilustrações com dados fictícios, geradas por `python scripts/gen_covers.py`.
- `src/three/`: cena 3D (avatar provisório com clipe `Blink` no `AnimationMixer`, mesa, monitor com terminal animado). No desktop o personagem fica fixo e desliza para a esquerda no "Sobre mim".
- `src/components/`: Loader, Nav, Hero, Sobre mim, O que eu faço, Carreira, Projetos (carrossel, Amorlize em destaque), Tecnologias, Terminal, Contato.

## Trocar pelo avatar real (Meshy)
1. Foto de corpo inteiro, de frente, braços levemente abertos (pose A), fundo liso.
2. meshy.ai → Image to 3D → Auto-Rig → exportar GLB/FBX e colocar em `public/models/`.
3. Animações (digitar, parado, acenar) no Mixamo; piscar com shape keys num clipe `Blink`.
4. Exportar GLB com Draco e criar `AvatarGLB.tsx` usando `useGLTF` + `useAnimations` com os mesmos nomes de clipe.

## Antes de publicar
- Domínio (ex.: leoborda.dev) e deploy (Vercel ou Netlify, build `npm run build`, pasta `dist`).
- Revisar textos da Parceiros da Educação (sem dados internos).
- Inspiração: devmachado.com.br e moncy.dev. Nenhum código ou asset deles foi usado: a licença do Moncy proíbe clonar o design e usar o avatar.
