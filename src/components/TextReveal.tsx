import { useEffect, useRef, useState } from "react";

interface TextRevealProps {
  children: string;
  className?: string;
}

export function TextReveal({ children, className }: TextRevealProps) {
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

  const words = children.split(" ");

  return (
    <div
      ref={ref}
      className={`text-reveal ${className ?? ""}`}
      data-revealed={revealed ? "true" : "false"}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="text-reveal-word"
          style={{ "--reveal-delay": `${index * 30}ms` } as React.CSSProperties}
        >
          <span className="text-reveal-word-base">{word}</span>
          <span className="text-reveal-word-fill">{word}</span>
        </span>
      ))}
    </div>
  );
}
