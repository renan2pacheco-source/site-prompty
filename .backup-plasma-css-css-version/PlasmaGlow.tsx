import type { CSSProperties } from "react";

/**
 * PlasmaGlow — versão CSS puro do antigo Plasma WebGL.
 *
 * Recria o mesmo efeito de "aurora" com 3 camadas de radial-gradient
 * animadas via @keyframes + filter:blur + mix-blend-mode:screen.
 * Sem WebGL, sem JS no loop, sem dependências externas.
 *
 * Props compatíveis com o Plasma antigo pra não quebrar call sites.
 * Mouse interactivity foi removida (não era usada nos 2 call sites).
 */
type PlasmaGlowProps = {
  /** Cor base da camada primária. Camadas secundária/accent são derivadas. */
  color?: string;
  /** Opacidade global (0-1). Default 0.5. */
  opacity?: number;
  /** Multiplicador de escala dos layers. Default 1. */
  scale?: number;
  /** Classe extra pra customização por call site. */
  className?: string;
  /** Estilo inline extra. */
  style?: CSSProperties;
};

export function PlasmaGlow({
  color = "#7c5cff",
  opacity = 0.5,
  scale = 1,
  className = "",
  style,
}: PlasmaGlowProps) {
  return (
    <div
      className={`plasma-css ${className}`.trim()}
      style={
        {
          "--plasma-color": color,
          "--plasma-opacity": String(opacity),
          "--plasma-scale": String(scale),
          ...style,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <span className="plasma-layer plasma-layer-1" />
      <span className="plasma-layer plasma-layer-2" />
      <span className="plasma-layer plasma-layer-3" />
    </div>
  );
}
