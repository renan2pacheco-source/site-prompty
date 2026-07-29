# 🚀 Deploy — Prompty

## Stack
**GitHub Pages** via **GitHub Actions** (automático).

## Como funciona
Toda vez que você fizer **push na branch `main`**, o GitHub Actions:
1. Builda com `npm run build`
2. Faz upload do `dist/` pro Pages
3. Publica em `https://renan2pacheco-source.github.io/site-prompty/`

## 🔒 Regras ABSOLUTAS (pro OpenCode)
- **NUNCA mude o `base` no `vite.config.ts`**. É `/site-prompty/` e ponto final.
- **NUNCA faça deploy manual** — não crie script de deploy, não dê push em gh-pages na mão.
- **NUNCA crie outro remote** — o único remote é `origin → site-prompty.git`.
- **Se o deploy falhar**, verifique o Actions no GitHub, não invente outra forma de subir.

## Deploy manual (emergência)
Se precisar forçar um deploy sem fazer push no código:
```bash
# Vá no GitHub > Actions > "Deploy to GitHub Pages" > Run workflow
```

## CSP e Headers
O GitHub Pages não permite headers HTTP personalizados. Se um dia mudar de hospedagem, configure:
```
Content-Security-Policy: default-src 'self'; img-src 'self' data: https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
```
