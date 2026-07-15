import { useEffect, useRef, useState } from "react";

import { Iphone } from "./Iphone";
import { Plasma } from "./Plasma";

const SHOWCASE_VIDEO = `${import.meta.env.BASE_URL}iphone-showcase.mp4`;

export function PhoneShowcase() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const loadedRef = useRef(false);
  const [videoSrc, setVideoSrc] = useState<string>();
  const [shouldAutoplay, setShouldAutoplay] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const connection = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = connection.connection?.saveData === true;
    setShouldAutoplay(!(prefersReducedMotion || saveData));

    if (prefersReducedMotion || saveData) {
      loadedRef.current = true;
      setVideoSrc(SHOWCASE_VIDEO);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = host.querySelector("video");
          if (entry.isIntersecting) {
            if (!loadedRef.current) {
              loadedRef.current = true;
              setVideoSrc(SHOWCASE_VIDEO);
            } else if (shouldAutoplay) {
              video?.play().catch(() => undefined);
            }
          } else {
            video?.pause();
          }
        });
      },
      { rootMargin: "80px", threshold: 0.15 },
    );

    observer.observe(host);
    const onVisibility = () => {
      const video = host.querySelector("video");
      if (!video) return;
      if (document.visibilityState === "hidden") {
        video.pause();
      } else if (loadedRef.current && shouldAutoplay) {
        video.play().catch(() => undefined);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, [shouldAutoplay]);

  useEffect(() => {
    const video = hostRef.current?.querySelector("video");
    if (video && shouldAutoplay) {
      video.play().catch(() => undefined);
    }
  }, [videoSrc, shouldAutoplay]);

  return (
    <div ref={hostRef} className="home-iphone-wrap" role="group" aria-label="Vídeo promocional de produto premium em iPhone">
      <Plasma color="#7c5cff" opacity={0.55} scale={1.4} mouseInteractive={false} className="home-iphone-plasma" />
      <div className="home-iphone-glow" aria-hidden="true" />
      <Iphone className="home-iphone" videoSrc={videoSrc} videoAutoPlay={shouldAutoplay} />
    </div>
  );
}
