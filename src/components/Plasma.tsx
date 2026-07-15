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

export function Plasma({
  color = "#7c5cff",
  opacity = 0.45,
  scale = 1,
  speed = 1,
  direction = "forward",
  style,
  className = "",
}: PlasmaProps) {
  const duration = `${Math.max(8, 24 / Math.max(speed, 0.1))}s`;
  const mergedStyle = {
    "--plasma-color": color,
    "--plasma-opacity": opacity,
    "--plasma-scale": scale,
    "--plasma-duration": duration,
    "--plasma-direction": direction === "pingpong" ? "alternate" : direction === "reverse" ? "reverse" : "normal",
    "--plasma-timing": direction === "pingpong" ? "ease-in-out" : "linear",
    "--plasma-iteration": "infinite",
    ...style,
  } as CSSProperties;

  return <div className={`plasma-stage ${className}`.trim()} style={mergedStyle} aria-hidden="true" />;
}
