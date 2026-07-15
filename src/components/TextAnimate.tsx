import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  motion,
  type Variants,
  type MotionProps,
  useReducedMotion,
} from "framer-motion";

type AnimationType = "text" | "word" | "character" | "line";
type AnimationVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "blurInDown"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleUp"
  | "scaleDown";

const motionElements = {
  article: motion.article,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  span: motion.span,
} as const;

type MotionElementType = keyof typeof motionElements;

interface TextAnimateProps
  extends Omit<MotionProps, "initial" | "animate" | "whileInView" | "variants" | "children"> {
  children: string;
  className?: string;
  segmentClassName?: string;
  delay?: number;
  duration?: number;
  variants?: Variants;
  as?: MotionElementType;
  by?: AnimationType;
  startOnView?: boolean;
  once?: boolean;
  animation?: AnimationVariant;
  accessible?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
  // Reason: `static` pula motion/variants/IO e renderiza o texto
  // direto. Usado no hero (que precisa estar visível no primeiro
  // paint) e em qualquer lugar onde a animação não é desejada.
  static?: boolean;
}

const staggerTimings: Record<AnimationType, number> = {
  text: 0.06,
  word: 0.05,
  character: 0.03,
  line: 0.06,
};

const defaultContainerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { delayChildren: 0, staggerChildren: 0.05 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
  exit: { opacity: 0 },
};

const defaultItemAnimationVariants: Record<AnimationVariant, { container: Variants; item: Variants }> = {
  fadeIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 12 },
      show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
      exit: { opacity: 0, y: 12, transition: { duration: 0.3 } },
    },
  },
  blurIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(8px)" },
      show: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.4 } },
      exit: { opacity: 0, filter: "blur(8px)", transition: { duration: 0.3 } },
    },
  },
  blurInUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(8px)", y: 16 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: { y: { duration: 0.4 }, opacity: { duration: 0.45 }, filter: { duration: 0.4 } },
      },
      exit: {
        opacity: 0,
        filter: "blur(8px)",
        y: 16,
        transition: { y: { duration: 0.3 }, opacity: { duration: 0.3 }, filter: { duration: 0.3 } },
      },
    },
  },
  blurInDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(8px)", y: -16 },
      show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.4 } },
      exit: { opacity: 0, filter: "blur(8px)", y: -16, transition: { duration: 0.3 } },
    },
  },
  slideUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: 16, opacity: 0 },
      show: { y: 0, opacity: 1, transition: { duration: 0.4 } },
      exit: { y: -16, opacity: 0, transition: { duration: 0.3 } },
    },
  },
  slideDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: -16, opacity: 0 },
      show: { y: 0, opacity: 1, transition: { duration: 0.4 } },
      exit: { y: 16, opacity: 0, transition: { duration: 0.3 } },
    },
  },
  slideLeft: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: 16, opacity: 0 },
      show: { x: 0, opacity: 1, transition: { duration: 0.4 } },
      exit: { x: -16, opacity: 0, transition: { duration: 0.3 } },
    },
  },
  slideRight: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: -16, opacity: 0 },
      show: { x: 0, opacity: 1, transition: { duration: 0.4 } },
      exit: { x: 16, opacity: 0, transition: { duration: 0.3 } },
    },
  },
  scaleUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 0.92, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: { duration: 0.4, scale: { type: "spring", damping: 18, stiffness: 280 } },
      },
      exit: { scale: 0.92, opacity: 0, transition: { duration: 0.3 } },
    },
  },
  scaleDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 1.08, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: { duration: 0.4, scale: { type: "spring", damping: 18, stiffness: 280 } },
      },
      exit: { scale: 1.08, opacity: 0, transition: { duration: 0.3 } },
    },
  },
};

const TextAnimateBase = ({
  children,
  delay = 0.4,
  duration = 0.35,
  variants,
  className,
  segmentClassName,
  as: Component = "p",
  startOnView = true,
  once = true,
  by = "word",
  animation = "fadeIn",
  accessible = true,
  highlightWords,
  highlightClassName = "destaque",
  static: isStatic = false,
  ...props
}: TextAnimateProps) => {
  const MotionComponent = motionElements[Component] ?? motion.p;
  const rootRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(!startOnView);
  const prefersReducedMotion = useReducedMotion();

  // Reason: useLayoutEffect + check inicial síncrono para que o
  // primeiro paint já tenha o estado correto. Antes, o useEffect
  // rodava DEPOIS do paint (texto invisível), e o IO demorava ~1s
  // pra entregar o callback no headless/Suspense. Resultado: hero
  // aparecia "saltado" sem o reveal.
  useLayoutEffect(() => {
    if (prefersReducedMotion) {
      setInView(true);
      return;
    }
    if (!startOnView) {
      setInView(true);
      return;
    }
    const node = rootRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    // Check síncrono antes do paint: se já está no viewport,
    // marca como visível sem esperar o callback do IO.
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const vw = window.innerWidth || document.documentElement.clientWidth;
    const alreadyVisible = rect.bottom > 0 && rect.right > 0 && rect.top < vh && rect.left < vw;
    if (alreadyVisible) {
      setInView(true);
      if (once) return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 0px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once, prefersReducedMotion, startOnView]);

  const segments = useMemo(() => {
    const split = (text: string): string[] => {
      switch (by) {
        case "word":
          return text.split(/(\s+)/);
        case "character":
          return text.split("");
        case "line":
          return text.split("\n");
        case "text":
        default:
          return [text];
      }
    };

    if (!highlightWords || highlightWords.length === 0) {
      return split(children).map((s) => ({ text: s, highlight: false }));
    }

    // Reason: preserva os separadores (espaços) e marca palavras que
    // batem com a lista highlightWords pra receber o span .destaque.
    // Remove pontuação do token e da lista pra matching mais robusto.
    const lowered = new Set(highlightWords.map((w) => w.toLowerCase()));
    const tokens = split(children);
    return tokens.map((token) => {
      const isWhitespace = token.trim().length === 0;
      if (isWhitespace) return { text: token, highlight: false };
      // Reason: strip trailing/leading punctuation and accent marks
      const cleaned = token.trim().toLowerCase().replace(/[.,;:!?¿¡]$/, "").replace(/^["'¿¡]/, "");
      const isHighlight = lowered.has(cleaned);
      return { text: token, highlight: isHighlight };
    });
  }, [by, children, highlightWords]);

  // Reason: stagger cap em 0.05s pra parágrafos longos (evita explosão
  // de spans e mantém o reveal responsivo em mobile).
  const effectiveStagger = useMemo(() => {
    const computed = duration / Math.max(segments.length, 1);
    return Math.min(computed, 0.05);
  }, [duration, segments.length]);

  const segmentKey = useMemo(() => {
    return segments.map((s) => s.text).join("|");
  }, [segments]);

  const containerVariants: Variants = variants
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            opacity: { duration: 0.01, delay },
            delayChildren: delay,
            staggerChildren: effectiveStagger,
          },
        },
        exit: {
          opacity: 0,
          transition: {
            staggerChildren: effectiveStagger,
            staggerDirection: -1,
          },
        },
      }
    : {
        ...defaultItemAnimationVariants[animation].container,
        show: {
          ...(defaultItemAnimationVariants[animation].container.show as object),
          transition: {
            delayChildren: delay,
            staggerChildren: effectiveStagger,
          },
        } as object,
        exit: {
          ...(defaultItemAnimationVariants[animation].container.exit as object),
          transition: {
            staggerChildren: effectiveStagger,
            staggerDirection: -1,
          },
        } as object,
      } as Variants;

  const itemVariants: Variants = variants ?? defaultItemAnimationVariants[animation].item;

  // Reason: modo `static` renderiza os segmentos como `<span>`s
  // normais (sem motion, sem variants, sem IO). Mantém `highlightWords`
  // e o mesmo `className`/`sr-only` para não mudar o visual/a11y.
  if (isStatic || prefersReducedMotion) {
    // Reason: tipagem permissiva para o tag HTML arbitrário.
    // Usar o mesmo padrão do `motionElements` acima.
    const StaticTag = motionElements[Component] as unknown as React.ElementType;
    return (
      <StaticTag
        className={[
          "text-animate",
          by === "line" ? "text-animate--line" : "",
          className ?? "",
        ].filter(Boolean).join(" ")}
        aria-label={accessible ? children : undefined}
        {...props}
      >
        {accessible ? <span className="sr-only">{children}</span> : null}
        {segments.map((segment, i) => (
          <span
            key={`${by}-${i}-${segment.text.length}-${segment.highlight ? "h" : "n"}`}
            className={[
              "text-animate-segment",
              by === "line" ? "text-animate-segment--line" : "",
              segmentClassName ?? "",
            ].filter(Boolean).join(" ")}
            aria-hidden={accessible ? true : undefined}
          >
            {segment.highlight ? (
              <span className={highlightClassName}>{segment.text}</span>
            ) : (
              segment.text
            )}
          </span>
        ))}
      </StaticTag>
    );
  }

  return (
    <MotionComponent
      ref={rootRef as never}
      key={`${by}:${segmentKey}`}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={[
        "text-animate",
        by === "line" ? "text-animate--line" : "",
        className ?? "",
      ].filter(Boolean).join(" ")}
      aria-label={accessible ? children : undefined}
      {...props}
    >
      {accessible ? <span className="sr-only">{children}</span> : null}
      {segments.map((segment, i) => (
        <motion.span
          key={`${by}-${i}-${segment.text.length}-${segment.highlight ? "h" : "n"}`}
          variants={itemVariants}
          className={[
            "text-animate-segment",
            by === "line" ? "text-animate-segment--line" : "",
            segmentClassName ?? "",
          ].filter(Boolean).join(" ")}
          aria-hidden={accessible ? true : undefined}
        >
          {segment.highlight ? (
            <span className={highlightClassName}>{segment.text}</span>
          ) : (
            segment.text
          )}
        </motion.span>
      ))}
    </MotionComponent>
  );
};

export const TextAnimate = memo(TextAnimateBase);
