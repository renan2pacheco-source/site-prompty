import clsx from "clsx";

export interface OrbitingCirclesProps {
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
}

export function OrbitingCircles({
  className,
  children,
  style,
  reverse,
  duration = 20,
  delay = 10,
  radius = 50,
  path = true,
}: OrbitingCirclesProps) {
  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="orbiting-circles-path"
        >
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}

      <div
        style={
          {
            "--duration": duration,
            "--radius": radius,
            "--delay": -delay,
            ...style,
          } as React.CSSProperties
        }
        className={clsx(
          "orbiting-circle-item",
          { "orbiting-circle-reverse": reverse },
          className
        )}
      >
        {children}
      </div>
    </>
  );
}
