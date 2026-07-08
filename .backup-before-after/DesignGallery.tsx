import { useEffect, useMemo, useState } from "react";

import { useColorExtraction, useCurrentColors } from "../hooks/use-color-extraction";
import { artworks } from "../data/gallery";

import { GalleryCard } from "./GalleryCard";
import { Marquee } from "./Marquee";

const CARD_SIZES: Array<"lg" | "md" | "sm"> = ["lg", "md", "sm", "md", "lg", "md", "sm", "md"];

export function DesignGallery() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const handleVisibility = () => {
      setPaused(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Pick a stable card index for color extraction (rotates every 12s).
  const [colorIndex, setColorIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % artworks.length);
    }, 12000);
    return () => clearInterval(id);
  }, []);

  const colors = useColorExtraction(artworks);
  const currentColors = useCurrentColors(colors, artworks[colorIndex]?.id);

  const backgroundStyle = useMemo(
    () => ({
      background: `
        radial-gradient(ellipse at 30% 20%, ${currentColors[0]}88 0%, transparent 50%),
        radial-gradient(ellipse at 70% 80%, ${currentColors[1]}88 0%, transparent 50%),
        radial-gradient(ellipse at 50% 50%, ${currentColors[2]}55 0%, transparent 70%),
        linear-gradient(180deg, #0a0a0a 0%, #111111 100%)
      `,
      transition: "background 1.4s ease",
    }),
    [currentColors],
  );

  return (
    <div
      className={`home-gallery-stage ${paused ? "is-paused" : ""}`}
      style={backgroundStyle}
    >
      <div className="home-gallery-frame" aria-hidden="true" />

      <header className="home-gallery-header">
        <p className="home-gallery-eyebrow">Direção visual</p>
      </header>

      <Marquee
        duration={75}
        reverse
        pauseOnHover
        gap={28}
        className="home-gallery-marquee"
      >
        {artworks.map((artwork, index) => (
          <GalleryCard
            key={`${artwork.id}-${index}`}
            artwork={artwork}
            size={CARD_SIZES[index % CARD_SIZES.length]}
          />
        ))}
      </Marquee>
    </div>
  );
}
