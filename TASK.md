# Animações de Texto + Átomo — Concluído (4 iterações)

## Resumo
- **Hero**: texto 100% estático, visível no primeiro paint
- **Demais seções**: h2 e parágrafo usam o **mesmo efeito** (TextAnimate fadeIn por palavra), com h2 disparando 300ms antes do parágrafo
- **Hub da Operação**: transformado em **átomo** — 4 ícones circulam o dashboard central, 3 anéis concêntricos, beams dinâmicos que seguem os ícones, centro pulsando

## Arquivos alterados (esta iteração: átomo)
- `src/components/AnimatedBeam.tsx` — adicionada prop `track` (rAF loop para seguir refs em movimento)
- `src/components/SistemasEmProducao.tsx` — reestruturado com `.atom-orbits`, `.atom-orbit-system` (gira), `.atom-orbit-center` (pulsa)
- `src/page-styles.css` — anéis concêntricos girando, wrapper orbital, pulse no centro, label do `::after` escondido durante rotação

## Comportamento do átomo

### Estrutura visual
- **3 anéis concêntricos** ao redor do centro (78% / 58% / 38% do container), com cores cyan/roxo/laranja
- **Cada anel gira** em velocidade diferente (22s / 18s reverso / 14s) com elétrons pulsando
- **Wrapper `.atom-orbit-system`** gira 360° em 28s levando os 4 ícones externos
- **Dashboard central** pulsa a cada 3.5s (box-shadow + scale oscilando)

### Beams dinâmicos
- Todos os 8 `AnimatedBeam` agora têm `track`, recalculando o path em `requestAnimationFrame`
- Pausam quando off-screen (IntersectionObserver) para economizar CPU
- Rastreiam os ícones em movimento em tempo real

### Responsividade
- Mobile: anéis adaptados (86% / 66% / 44%), ícones mais próximos das bordas
- `prefers-reduced-motion: reduce`: desativa todas as animações

## Verificação
- `npx tsc --noEmit` → exit 0
- `npm run build` → ✓ built in 1.76s
- Screenshots em `/tmp/prompty-atom/prod-{0..5}.png` (capturados a cada 500ms) confirmam rotação dos ícones
- Mobile screenshot em `/tmp/prompty-atom/prod-mobile.png` confirma layout responsivo

## Lições aprendidas

### Tracking de elementos em movimento via CSS transform
`ResizeObserver` detecta mudança de TAMANHO, não de posição. Quando os elementos se movem via `transform: rotate()` (CSS animation), o observer não dispara. Solução: `requestAnimationFrame` loop que recalcula o path a cada frame (pausado por IntersectionObserver quando off-screen).

### rAF + setState em React 19
8 beams × 1 rAF × 1 setState/frame = 8 renders/frame. React 19 batch updates automaticamente, então o impacto é mínimo. Mas em dispositivos fracos, é prudente pausar quando off-screen.

### CSS atômico: órbitas + elétrons
Criar o "feel atômico" não precisa de SVG complexo. Apenas:
- Anéis com `border-radius: 50%` + `border: 1px solid` (concêntricos, girando)
- `::before` no anel para ser o "elétron" (acompanha o anel na rotação)
- Wrapper girando 360deg com os ícones em coordenadas absolutas

Mais barato e mais bonito do que SVG com paths calculados.
