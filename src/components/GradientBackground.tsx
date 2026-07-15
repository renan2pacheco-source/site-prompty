import { GrainGradient } from "@paper-design/shaders-react";
import type { CSSProperties } from "react";

const GRADIENT_COLORS = [
  "hsl(210, 72%, 7%)",
  "hsl(205, 82%, 18%)",
  "hsl(193, 95%, 58%)",
];

interface GradientBackgroundProps {
  className?: string;
  style?: CSSProperties;
}

export function GradientBackground({ className, style }: GradientBackgroundProps) {
  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        ...style,
      }}
      aria-hidden="true"
    >
      <GrainGradient
        style={{ height: "100%", width: "100%" }}
        colorBack="hsl(0, 0%, 0%)"
        softness={0.82}
        intensity={0.62}
        noise={0.08}
        shape="corners"
        offsetX={0.05}
        offsetY={-0.08}
        scale={1.18}
        rotation={18}
        speed={0.55}
        colors={GRADIENT_COLORS}
      />
    </div>
  );
}
