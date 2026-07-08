import type { CSSProperties } from "react";

type PlasmaProps = {
  color?: string;
  opacity?: number;
  scale?: number;
  style?: CSSProperties;
  className?: string;
  speed?: number;
  direction?: "forward" | "reverse" | "pingpong";
  mouseInteractive?: boolean;
};

export function Plasma({ color = "#7c5cff", opacity = 0.45, scale = 1, style, className = "" }: PlasmaProps) {
  const mergedStyle = {
    "--plasma-color": color,
    "--plasma-opacity": opacity,
    "--plasma-scale": scale,
    ...style,
  } as CSSProperties;

  return <div className={`plasma-stage ${className}`.trim()} style={mergedStyle} aria-hidden="true" />;
}
