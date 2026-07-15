import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BorderBeam } from "./BorderBeam";

type Step = readonly [numero: string, titulo: string, descricao: string];

type ProcessTimelineProps = {
  steps: ReadonlyArray<Step>;
};

// Reason: ease editorial/suave. Mesmo curve do Framer (custom cubic-bezier "Apple-like").
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  // Reason: o line SVG precisa do width do container em pixels pra desenhar
  // na proporção certa. Medimos com ResizeObserver e re-rodamos a animação
  // da linha quando o layout muda (resize, troca de breakpoint).
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const reducedMotion = useReducedMotion();
  const reduced = reducedMotion ?? prefersReducedMotion();

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => setTrackWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reason: cada nó corresponde a um step. A linha conecta (nó0→nó1→nó2→nó3).
  // pathLength 0→1 com delay pra começar DEPOIS dos nós entrarem.
  const lineDuration = useMemo(() => (reduced ? 0 : 1.4), [reduced]);
  const lineDelay = useMemo(() => (reduced ? 0 : 0.2), [reduced]);

  return (
    <div className="process-timeline">
      <div className="process-track" ref={trackRef}>
        {/* Linha horizontal para Desktop/Tablet */}
        <svg
          className="process-track-line process-track-line--horizontal"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="0" y1="50" x2="100" y2="50" className="process-track-line-bg" />
          <motion.line
            x1="0"
            y1="50"
            x2="100"
            y2="50"
            className="process-track-line-fill"
            initial={{ pathLength: reduced ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: lineDuration, ease: "easeInOut", delay: lineDelay }}
          />
        </svg>
        {/* Linha vertical para Mobile */}
        <svg
          className="process-track-line process-track-line--vertical"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="50" y1="0" x2="50" y2="100" className="process-track-line-bg" />
          <motion.line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            className="process-track-line-fill"
            initial={{ pathLength: reduced ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: lineDuration, ease: "easeInOut", delay: lineDelay }}
          />
        </svg>
        {steps.map(([numero], i) => (
          <motion.div
            key={numero}
            className="process-track-node"
            initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.55,
              ease: EASE_OUT_EXPO,
              delay: 0.2 + i * 0.12,
            }}
          >
            <span className="process-track-node-dot" aria-hidden="true" />
            <span className="process-track-node-num">{numero}</span>
          </motion.div>
        ))}
      </div>

      <div className="process-grid" style={{ "--track-w": `${trackWidth}px` } as React.CSSProperties}>
        {steps.map(([numero, titulo, descricao], i) => (
          <motion.article
            key={titulo}
            className="process-item glass-border"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.7,
              ease: EASE_OUT_EXPO,
              delay: 0.6 + i * 0.12,
            }}
            whileHover={reduced ? undefined : { y: -8, scale: 1.015 }}
          >
            {!reduced && (
              <BorderBeam
                duration={8}
                delay={i * 2}
                size={120}
                borderWidth={1.2}
                colorFrom="#9feaff"
                colorTo="#7c5cff"
              />
            )}
            <span className="process-item-num">{numero}</span>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
