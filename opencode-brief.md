# Alteração: Seção "Operação Integrada"

## Localização
- Componente: `src/components/SistemasEmProducao.tsx`
- Estilos atuais em: `src/page-styles.css` (classes .beam-demo, .beam-column, .beam-circle, .beam-circle--main etc.)
- Estilos do card/chart também em `src/page-styles.css` (.sistemas-card, .sistemas-chart, .sistemas-pie-*)

## O que mudar

### 1. Layout dos ícones (SistemasEmProducao.tsx)

**Layout ATUAL (ruim):**
- Coluna esquerda: Site, Instagram, Google Maps (empilhados)
- Centro: WhatsApp (beam-circle--main)
- Direita: CRM/Dashboard
- Beams: cada ícone da esquerda → WhatsApp, WhatsApp → CRM

**Layout DESEJADO (radial, hub-and-spoke):**
- **Centro**: Dashboard/CRM (`AnalyticsRoundedIcon`) - ÚNICO ícone central
- **Ao redor** (4 posições: top-left, top-right, bottom-left, bottom-right ou algo radial):
  - WhatsApp (`WhatsAppIcon`)
  - Instagram (`InstagramIcon`)
  - Site (`LanguageRoundedIcon`)
  - Google Maps (`LocationOnRoundedIcon`)
- **Beams**: Cada ícone externo conectado ao centro (dashboard) com AnimatedBeam
- **Extra**: Se quiser, beams conectando os externos entre si pra dar sensação de "interconectados"

### 2. O container/card atrás (page-styles.css)

O `.beam-demo` atual tem um fundo escuro simples com borda 1px e border-radius. O usuário disse "esse card atras está feio, precisamos de alguma alternativa melhor".

Ideias para melhorar:
- Efeito de vítreo/glass mais refinado
- Gradiente animado sutil no fundo
- Borda com gradiente (em vez de borda sólida)
- Glow suave ao redor do container (especialmente perto do centro onde fica o dashboard)
- Mantenha o Plasma existente atrás

### 3. Considerações

- Mantenha todos os imports e a estrutura de refs (useRef) para o AnimatedBeam funcionar
- O AnimatedBeam usa containerRef, fromRef, toRef - cada ícone precisa de sua própria ref
- A classe `.beam-circle--main` deve ir pro ícone do Dashboard (não mais WhatsApp)
- Mantenha a responsividade (320px a 860px)
- Use gap/clamp nos tamanhos para responsividade
- As cores do beam (gradientStartColor, gradientStopColor) podem variar por conexão

## Arquivos para modificar
1. `src/components/SistemasEmProducao.tsx` - reestruturar layout
2. `src/page-styles.css` - atualizar classes .beam-demo, .beam-circle, e adicionar novo layout radial

## Não modificar
- Não mude outros componentes
- Não mude o AnimatedBeam.tsx
- Não quebre a build
