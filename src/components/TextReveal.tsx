import { useEffect, useRef, useState } from "react";

interface TextRevealProps {
  children: string;
  className?: string;
  highlightWords?: string[];
}

export function TextReveal({ children, className, highlightWords }: TextRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Reason: split que preserva pontuação colada na palavra (ex.: "digital.").
  // Regex captura palavras com sinais gráficos/opção sem dividir.
  const tokens = children.match(/[\wÀ-ÿ-]+(?:[.,;:!?¿¡"')]*)|[^\wÀ-ÿ]+/g) ?? children.split(" ");
  const lowered = new Set((highlightWords ?? []).map((w) => w.toLowerCase()));

  return (
    <div
      ref={ref}
      className={`text-reveal ${className ?? ""}`}
      data-revealed={revealed ? "true" : "false"}
    >
      {tokens.map((word, index) => {
        const cleaned = word
          .trim()
          .toLowerCase()
          .replace(/[.,;:!?¿¡"')]+$/, "")
          .replace(/^["'¿¡(]+/, "");
        const isHighlight = lowered.has(cleaned);
        const delay = `${index * 30}ms`;
        if (isHighlight) {
          return (
            <span
              key={`${word}-${index}`}
              className="text-reveal-word"
              style={{ "--reveal-delay": delay } as React.CSSProperties}
            >
              <span className="text-reveal-word-base">{word}</span>
              <span className="text-reveal-word-fill">
                <span className="destaque">{word}</span>
              </span>
            </span>
          );
        }
        return (
          <span
            key={`${word}-${index}`}
            className="text-reveal-word"
            style={{ "--reveal-delay": delay } as React.CSSProperties}
          >
            <span className="text-reveal-word-base">{word}</span>
            <span className="text-reveal-word-fill">{word}</span>
          </span>
        );
      })}
    </div>
  );
}
