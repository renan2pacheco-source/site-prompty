import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Texture, Triangle } from "ogl";

interface MetallicPaintProps {
  imageSrc: string;
  seed?: number;
  scale?: number;
  patternSharpness?: number;
  noiseScale?: number;
  speed?: number;
  liquid?: number;
  brightness?: number;
  contrast?: number;
  refraction?: number;
  blur?: number;
  tintColor?: string;
}

// Helper to convert hex to RGB normalization [0, 1]
function hexToRgb(hex: string): [number, number, number] {
  const cleanHex = hex.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
  return [isNaN(r) ? 1 : r, isNaN(g) ? 1 : g, isNaN(b) ? 1 : b];
}

const vertexShader = `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tMap;
  uniform float uTime;
  uniform float uSeed;
  uniform float uScale;
  uniform float uPatternSharpness;
  uniform float uNoiseScale;
  uniform float uLiquid;
  uniform float uBrightness;
  uniform float uContrast;
  uniform float uRefraction;
  uniform vec3 uTintColor;

  // Description : Array and textureless GLSL 2D simplex noise.
  //      Author : Ian McEwan, Ashima Arts.
  //  Maintainer : ijm
  //     Lastmod : 20110822 (ijm)
  //     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
  //               Distributed under the MIT License. See LICENSE file.
  //               https://github.com/ashima/webgl-noise

  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx) ;
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0) )
    + i.x + vec3(0.0, i1.x, 1.0) );
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 a0 = x - floor(x + 0.5);
    vec3 g = a0 * vec3(x0.x, x12.xz) + h * vec3(x0.y, x12.yw);
    vec3 clip = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    g *= clip;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    
    // Liquid distortion
    vec2 noiseUv = uv * uNoiseScale + vec2(uTime * 0.08, uTime * 0.04) + vec2(uSeed);
    float n1 = snoise(noiseUv);
    float n2 = snoise(noiseUv + vec2(4.2, 1.7));
    
    vec2 distortedUv = uv + vec2(n1, n2) * uRefraction * uLiquid;
    distortedUv = clamp(distortedUv, 0.0, 1.0);
    
    vec4 tex = texture2D(tMap, distortedUv);
    
    // Metallic chrome ripple
    float metalNoise = snoise(uv * uScale + vec2(n1, n2) * uPatternSharpness);
    float chrome = sin(metalNoise * 8.0 + uTime * 1.5) * 0.5 + 0.5;
    
    vec3 baseColor = tex.rgb;
    float alpha = tex.a;
    
    // Add metallic reflection
    vec3 tint = uTintColor * chrome;
    vec3 metallicColor = mix(baseColor, baseColor * 0.3 + tint * 0.8, uLiquid);
    
    // Brightness and contrast
    vec3 finalColor = (metallicColor - 0.5) * uContrast + 0.5 + (uBrightness - 1.0);
    
    gl_FragColor = vec4(finalColor * alpha, alpha);
  }
`;

export default function MetallicPaint({
  imageSrc,
  seed = 42,
  scale = 3,
  patternSharpness = 1.2,
  noiseScale = 0.5,
  speed = 0.4,
  liquid = 0.8,
  brightness = 1.8,
  contrast = 0.6,
  refraction = 0.015,
  tintColor = "#a78bfa",
}: MetallicPaintProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    // Initialize OGL Renderer
    const renderer = new Renderer({
      canvas,
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });
    const gl = renderer.gl;

    // Get parent bounds
    const rect = container.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height);

    // Create single fullscreen triangle
    const geometry = new Triangle(gl);

    let program: Program;
    let mesh: Mesh;
    let animationFrameId: number;
    let time = 0;

    const img = new Image();
    if (imageSrc.startsWith("http://") || imageSrc.startsWith("https://")) {
      img.crossOrigin = "anonymous";
    }

    img.onload = () => {
      // Create texture with the image already loaded
      const texture = new Texture(gl, {
        image: img,
        generateMipmaps: false,
        premultiplyAlpha: true,
      });

      // Uniforms
      const rgbTint = hexToRgb(tintColor);
      program = new Program(gl, {
        vertex: vertexShader,
        fragment: fragmentShader,
        uniforms: {
          tMap: { value: texture },
          uTime: { value: 0 },
          uSeed: { value: seed },
          uScale: { value: scale },
          uPatternSharpness: { value: patternSharpness },
          uNoiseScale: { value: noiseScale },
          uLiquid: { value: liquid },
          uBrightness: { value: brightness },
          uContrast: { value: contrast },
          uRefraction: { value: refraction },
          uTintColor: { value: rgbTint },
        },
        transparent: true,
      });

      mesh = new Mesh(gl, { geometry, program });

      const render = () => {
        animationFrameId = requestAnimationFrame(render);
        time += 0.05 * speed;
        program.uniforms.uTime.value = time;
        renderer.render({ scene: mesh });
      };

      render();
    };

    img.onerror = (err) => {
      console.error("Falha ao carregar a imagem para o MetallicPaint:", err);
    };

    img.src = imageSrc;

    // Resize handler
    const handleResize = () => {
      const newRect = container.getBoundingClientRect();
      renderer.setSize(newRect.width, newRect.height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      resizeObserver.disconnect();
      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
      // Clean WebGL resources
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [
    imageSrc,
    seed,
    scale,
    patternSharpness,
    noiseScale,
    speed,
    liquid,
    brightness,
    contrast,
    refraction,
    tintColor,
  ]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", position: "relative" }}
      className="liquid-glass-logo-canvas"
    />
  );
}
