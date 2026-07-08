import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function StaggerReveal({ children, className = "", delay = 0.07 }: StaggerRevealProps) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;
        const motionProps: HTMLMotionProps<"div"> = {
          initial: { opacity: 0, y: 32, scale: 0.92 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: {
            type: "spring",
            stiffness: 220,
            damping: 24,
            mass: 0.8,
            delay: index * delay,
          },
        };
        return cloneElement(child as React.ReactElement, motionProps);
      })}
    </div>
  );
}
