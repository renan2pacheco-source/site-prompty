import { useEffect, useState } from "react";

import { extractColors } from "../lib/color-extractor";
import { DEFAULT_COLORS } from "../lib/slider-constants";
import type { Artwork } from "../types/artwork";

export function useColorExtraction(artworks: Artwork[]): Record<number, string[]> {
  const [colors, setColors] = useState<Record<number, string[]>>({});

  useEffect(() => {
    let cancelled = false;
    artworks.forEach((artwork) => {
      extractColors(artwork.image).then((extracted) => {
        if (cancelled) return;
        setColors((prev) => ({ ...prev, [artwork.id]: extracted }));
      });
    });
    return () => {
      cancelled = true;
    };
  }, [artworks]);

  return colors;
}

export function useCurrentColors(colors: Record<number, string[]>, artworkId: number | undefined): string[] {
  return colors[artworkId ?? -1] ?? [...DEFAULT_COLORS];
}
