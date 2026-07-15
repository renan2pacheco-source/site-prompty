import { useEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

type SplitTextTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
type SplitType = "chars" | "words" | "lines" | "words, chars";

type SplitTextProps = HTMLAttributes<HTMLElement> & {
  tag?: SplitTextTag;
  text: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: SplitType;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: CSSProperties["textAlign"];
  highlightWords?: string[];
  highlightClassName?: string;
  onLetterAnimationComplete?: () => void;
  // Reason: `static` pula split/GSAP/ScrollTrigger e renderiza o
  // texto direto. Usado no hero, que precisa estar visível já no
  // primeiro paint sem nenhum reveal.
  static?: boolean;
};

type SplitElement = HTMLElement & {
  _rbsplitInstance?: GSAPSplitText | null;
};

function normalizeWord(word: string) {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;

    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function SplitText({
  tag = "p",
  text,
  className = "",
  delay = 15,
  duration = 0.4,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  highlightWords,
  highlightClassName = "destaque",
  onLetterAnimationComplete,
  style,
  static: isStatic = false,
  ...props
}: SplitTextProps) {
  const ref = useRef<SplitElement | null>(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (!document.fonts || document.fonts.status === "loaded") {
      setFontsLoaded(true);
      return;
    }

    document.fonts.ready.then(() => setFontsLoaded(true));
  }, []);

  useGSAP(() => {
    const el = ref.current;
    if (!el || !text || !fontsLoaded || reduced || animationCompletedRef.current) return;

    if (el._rbsplitInstance) {
      try {
        el._rbsplitInstance.revert();
      } catch {
        /* noop */
      }
      el._rbsplitInstance = null;
    }

    const startPct = (1 - threshold) * 100;
    const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
    const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
    const marginUnit = marginMatch ? marginMatch[2] || "px" : "px";
    const sign = marginValue === 0 ? "" : marginValue < 0 ? `-=${Math.abs(marginValue)}${marginUnit}` : `+=${marginValue}${marginUnit}`;
    const start = `top ${startPct}%${sign}`;
    let targets: Element[] = [];

    const splitInstance = new GSAPSplitText(el, {
      type: splitType,
      smartWrap: true,
      autoSplit: splitType === "lines",
      linesClass: "split-line",
      wordsClass: "split-word",
      charsClass: "split-char",
      reduceWhiteSpace: false,
      onSplit: (self) => {
        if (splitType.includes("chars") && self.chars.length) targets = self.chars;
        if (!targets.length && splitType.includes("words") && self.words.length) targets = self.words;
        if (!targets.length && splitType.includes("lines") && self.lines.length) targets = self.lines;
        if (!targets.length) targets = self.chars || self.words || self.lines;
      },
    });

    gsap.fromTo(
      targets,
      { ...from },
      {
        ...to,
        duration,
        ease,
        stagger: delay / 1000,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          fastScrollEnd: true,
          anticipatePin: 0.4,
        },
        onComplete: () => {
          animationCompletedRef.current = true;
          onCompleteRef.current?.();
        },
        willChange: "transform, opacity",
        force3D: true,
        immediateRender: false,
      },
    );

    el._rbsplitInstance = splitInstance;
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === el) trigger.kill();
      });
      try {
        el._rbsplitInstance?.revert();
      } catch {
        /* noop */
      }
      el._rbsplitInstance = null;
    };
  }, {
    dependencies: [delay, duration, ease, fontsLoaded, from, reduced, rootMargin, splitType, text, threshold, to],
    scope: ref,
    revertOnUpdate: true,
  });

  const highlighted = useMemo(() => new Set((highlightWords ?? []).map(normalizeWord)), [highlightWords]);
  const tokens = useMemo(() => text.split(/(\s+)/), [text]);
  const Tag = tag;
  const classes = ["split-parent", className].filter(Boolean).join(" ");

  // Reason: modo `static` renderiza texto direto, sem split/GSAP/ScrollTrigger.
  // Mantém `highlightWords` (cores) e o mesmo JSX-base, só remove as
  // propriedades que só fazem sentido durante a animação de split.
  if (isStatic) {
    return (
      <Tag
        className={classes}
        style={{
          textAlign,
          ...style,
        }}
        aria-label={text}
        {...props}
      >
        <span aria-hidden="true">
          {tokens.map((token, index) => {
            const isHighlighted = highlighted.has(normalizeWord(token));
            return isHighlighted ? (
              <span className={highlightClassName} key={`${token}-${index}`}>
                {token}
              </span>
            ) : (
              token
            );
          })}
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as never}
      className={classes}
      style={{
        textAlign,
        overflow: "hidden",
        display: "block",
        whiteSpace: "normal",
        wordWrap: "break-word",
        willChange: "transform, opacity",
        ...style,
      }}
      aria-label={text}
      {...props}
    >
      <span aria-hidden="true">
        {tokens.map((token, index) => {
          const isHighlighted = highlighted.has(normalizeWord(token));
          return isHighlighted ? (
            <span className={highlightClassName} key={`${token}-${index}`}>
              {token}
            </span>
          ) : (
            token
          );
        })}
      </span>
    </Tag>
  );
}

export default SplitText;
