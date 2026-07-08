import { DEFAULT_COLORS } from "./slider-constants";

export async function extractColors(imageUrl: string): Promise<string[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve([...DEFAULT_COLORS]);
        return;
      }

      const sampleSize = 50;
      canvas.width = sampleSize;
      canvas.height = sampleSize;

      try {
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      } catch {
        resolve([...DEFAULT_COLORS]);
        return;
      }

      try {
        const imageData = ctx.getImageData(0, 0, sampleSize, sampleSize);
        const pixels = imageData.data;
        const colorMap = new Map<string, { count: number; r: number; g: number; b: number }>();

        for (let i = 0; i < pixels.length; i += 4) {
          const r = Math.min(255, Math.round(pixels[i] / 32) * 32);
          const g = Math.min(255, Math.round(pixels[i + 1] / 32) * 32);
          const b = Math.min(255, Math.round(pixels[i + 2] / 32) * 32);
          const key = `${r},${g},${b}`;
          const entry = colorMap.get(key);
          if (entry) {
            entry.count += 1;
          } else {
            colorMap.set(key, { count: 1, r, g, b });
          }
        }

        const sorted = Array.from(colorMap.values()).sort((a, b) => b.count - a.count);
        const top = sorted.slice(0, 3).map(({ r, g, b }) => `rgb(${r}, ${g}, ${b})`);
        resolve(top.length === 3 ? top : [...DEFAULT_COLORS]);
      } catch {
        resolve([...DEFAULT_COLORS]);
      }
    };

    img.onerror = () => resolve([...DEFAULT_COLORS]);
    img.src = imageUrl;
  });
}
