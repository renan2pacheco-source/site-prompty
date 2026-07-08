import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  gap?: number;
};

export function Marquee({
  children,
  className = "",
  duration = 60,
  reverse = false,
  pauseOnHover = true,
  gap = 28,
}: MarqueeProps) {
  const style = {
    "--marquee-duration": `${duration}s`,
    "--marquee-gap": `${gap}px`,
  } as CSSProperties;

  return (
    <div
      className={`marquee ${pauseOnHover ? "marquee--pause-on-hover" : ""} ${className}`.trim()}
      style={style}
      role="group"
      aria-label="Galeria de designs em loop contínuo"
    >
      <div className={`marquee-track ${reverse ? "marquee-track--reverse" : ""}`}>
        <div className="marquee-content" role="list">
          {children}
        </div>
        <div className="marquee-content" role="list" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
