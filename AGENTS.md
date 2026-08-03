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
- **Deploy via rsync para o HP** (100.69.104.48) — ver `DEPLOY.md`
- **Único remote**: `origin → renan2pacheco-source/site-prompty.git` (código)
- **`base` no vite.config.ts**: `/site-prompty/` — NUNCA mude
- **URL final**: `https://renan.tail2cc117.ts.net/site-prompty/`
- **NUNCA use GitHub Pages** — não faça push em gh-pages, não reative o workflow antigo
- **DEPLOY.md** no projeto tem todos os detalhes
