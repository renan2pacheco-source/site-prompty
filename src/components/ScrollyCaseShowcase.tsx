import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Iphone } from "./Iphone";
import { MobileUIPreview, type CaseSlide } from "./MobileUIPreview";

type Props = {
  slides: ReadonlyArray<CaseSlide>;
};

const AUTOPLAY_MS = 3500;
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollyCaseShowcase({ slides }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const autoplayRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const reduced = useReducedMotion();

  const slide = slides[activeIndex] ?? slides[0];

  const goToSlide = (direction: 1 | -1) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2),
      { threshold: [0, 0.2, 0.6] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }

    if (reduced || isPaused || !isVisible || slides.length <= 1) return;

    autoplayRef.current = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => {
      if (autoplayRef.current !== null) {
        window.clearInterval(autoplayRef.current);
        autoplayRef.current = null;
      }
    };
  }, [isPaused, isVisible, reduced, slides.length]);

  useEffect(() => {
    if (!isVisible || typeof window === "undefined") return;
    slides.forEach((item) => {
      const image = new Image();
      image.src = item.phoneImage ?? item.image;
    });
  }, [isVisible, slides]);

  useEffect(() => {
    return () => {
      if (wheelLockRef.current !== null) {
        window.clearTimeout(wheelLockRef.current);
      }
    };
  }, []);

  if (!slide) return null;

  return (
    <div
      ref={rootRef}
      className="case-showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onWheel={(event) => {
        if (slides.length <= 1 || Math.abs(event.deltaY) < 30) return;
        event.preventDefault();
        if (wheelLockRef.current !== null) return;
        goToSlide(event.deltaY > 0 ? 1 : -1);
        wheelLockRef.current = window.setTimeout(() => {
          wheelLockRef.current = null;
        }, 620);
      }}
      onTouchStart={(event) => {
        touchStartYRef.current = event.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartYRef.current === null || slides.length <= 1) return;
        const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
        const deltaY = touchStartYRef.current - endY;
        touchStartYRef.current = null;
        if (Math.abs(deltaY) > 34) goToSlide(deltaY > 0 ? 1 : -1);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "PageDown") {
          event.preventDefault();
          goToSlide(1);
        }
        if (event.key === "ArrowUp" || event.key === "PageUp") {
          event.preventDefault();
          goToSlide(-1);
        }
      }}
      tabIndex={0}
      aria-label="Feed social dentro do celular"
    >
      <div className="case-showcase-glow" aria-hidden="true" />

      <div className="case-phone-stage">
        <Iphone
          className="case-iphone"
          overlay={
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.id}
                className="case-screen-slide"
                initial={reduced ? false : { opacity: 0, y: 96, scale: 0.985, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={reduced ? undefined : { opacity: 0, y: -96, scale: 1.015, filter: "blur(8px)" }}
                transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
              >
                <MobileUIPreview slide={slide} />
              </motion.div>
            </AnimatePresence>
          }
        />
      </div>

      <div className="case-showcase-meta" aria-hidden="true">
        <span className="case-showcase-count">0{activeIndex + 1} / 0{slides.length}</span>
        <span className="case-showcase-name">{slide.postLabel ?? slide.brand}</span>
      </div>

      <div className="case-showcase-dots" aria-label="Cases exibidos no celular">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === activeIndex ? "case-showcase-dot case-showcase-dot--active" : "case-showcase-dot"}
            aria-label={`Mostrar post ${item.postLabel ?? item.brand}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
