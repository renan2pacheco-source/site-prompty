# 🚀 Deploy — Prompty

## Stack
**Servidor pessoal (HP ProLiant)** via **rsync** manual ou automatizado.

- **URL oficial**: `https://renan.tail2cc117.ts.net/site-prompty/`
- **Tunnel**: Tailscale Funnel → `localhost:443` (nginx) → `/var/www/html/site-prompty/`
- **HP**: `100.69.104.48` (renan)

## Como funciona
O agente (ou você) roda localmente:

```bash
cd "/home/renan/Área de trabalho/Segundo cérebro/04-Projetos/00-DEV/Prompty v2/codigo"
npm run build
rsync -avz --delete dist/ renan@100.69.104.48:/var/www/html/site-prompty/
```

O nginx do HP (config em `/etc/nginx/sites-enabled/fokus-tailscale`) já tem o
`location /site-prompty/` apontando para esse path, então não precisa reload.

## 🔒 Regras ABSOLUTAS (pro OpenCode)
- **NUNCA mexa no `vite.config.ts` → `base`**. É `/site-prompty/` e ponto final. Mudou,
  quebra o tunnel e o GitHub Pages antigo (se voltar).
- **NUNCA faça push pra `gh-pages` na mão** — não tem mais Pages, é só ruído.
- **NUNCA faça `npm run deploy` ou similar** — o fluxo é build + rsync, sempre.
- **NUNCA crie outro remote** — o `origin` aponta pro repositório, mas o deploy
  é rsync pro HP, não push.
- **Se o deploy falhar**, verifique (a) ssh key no HP, (b) path existe
  (`/var/www/html/site-prompty`), (c) nginx config (`fokus-tailscale`).

## Verificação pós-deploy
```bash
curl -sI https://renan.tail2cc117.ts.net/site-prompty/ | head -3
curl -s https://renan.tail2cc117.ts.net/site-prompty/ | grep -c "Instrument+Serif"
# Deve ser 1 (presença da fonte nova no HTML)
```

## Migrar de volta para GitHub Pages (se precisar)
1. Restaurar `.github/workflows/deploy.yml` do git
2. Push na `main` — Actions cuida do resto
3. Atualizar o tunnel/nginx para fazer proxy reverso para `renan2pacheco-source.github.io/site-prompty/`
