import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type NeonGradientCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  borderSize?: number;
  borderRadius?: number;
  neonColors?: {
    firstColor: string;
    secondColor: string;
  };
};

export function NeonGradientCard({
  children,
  borderSize = 2,
  borderRadius = 30,
  neonColors = { firstColor: "#9feaff", secondColor: "#7c5cff" },
  className = "",
  style,
  ...props
}: NeonGradientCardProps) {
  const neonStyle = {
    "--neon-border-size": `${borderSize}px`,
    "--neon-radius": `${borderRadius}px`,
    "--neon-inner-radius": `${Math.max(borderRadius - borderSize, 0)}px`,
    "--neon-first-color": neonColors.firstColor,
    "--neon-second-color": neonColors.secondColor,
    ...style,
  } as CSSProperties;

  return (
    <div className={`neon-gradient-card ${className}`.trim()} style={neonStyle} {...props}>
      <div className="neon-gradient-card-inner liquid-glass-enhanced">{children}</div>
    </div>
  );
}
