# Deploy no GitHub Pages

O projeto esta configurado para publicar em `https://<usuario>.github.io/site-2-nucleo/`.

1. Execute `npm run build`.
2. Publique o conteudo de `dist/` no GitHub Pages.
3. Mantenha a opcao de publicacao em `GitHub Actions` ou na pasta de artefatos do fluxo de deploy.

Os arquivos `.nojekyll` e `404.html` sao gerados junto ao site para evitar processamento do Jekyll e para recuperar acessos diretos a `/solucoes`, `/investimento` e `/contato`.

O GitHub Pages nao permite definir headers HTTP personalizados. Em uma hospedagem com proxy ou CDN, configure pelo menos:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data: https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
```
