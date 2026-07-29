# Prompty v2

**Stack:** React + TypeScript + Vite
**Status:** WIP — em desenvolvimento

## Estrutura
```
codigo/
├── src/
│   ├── components/   # Componentes React
│   ├── pages/        # Páginas
│   ├── styles/       # CSS / Tailwind
│   └── App.tsx       # Entrypoint
├── public/           # Assets estáticos
└── package.json
```

## Features Planejadas
- [ ] Landing moderna com animações
- [ ] Seção de serviços interativa
- [ ] Blog/portfólio
- [ ] Formulário de contato
- [ ] SEO otimizado

## Regras
- TypeScript estrito — NÃO use `any`
- Componentes funcionais com hooks
- Testes com Vitest
- Build: `npm run build` antes de declarar pronto

## 🚨 REGRAS DE DEPLOY (NUNCA VIOLAR)
- **Único remote**: `origin → renan2pacheco-source/site-prompty.git`
- **`base` no vite.config.ts**: `/site-prompty/` — NUNCA mude
- **URL final**: `https://renan2pacheco-source.github.io/site-prompty/`
- **GitHub Actions** faz o deploy automático no push pra `main`
- **NUNCA faça deploy manual** — não crie script, não dê push em gh-pages
- **NUNCA crie outro remote** — se existir outro remote, remova
- **DEPLOY.md** no projeto tem todos os detalhes
