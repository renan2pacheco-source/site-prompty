import React, { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import './MagicBento.css';

// Premium icons from MUI
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import SyncRoundedIcon from "@mui/icons-material/SyncRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import ComputerRoundedIcon from "@mui/icons-material/ComputerRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";

const DEFAULT_PARTICLE_COUNT = 10;
const DEFAULT_SPOTLIGHT_RADIUS = 280;
const DEFAULT_GLOW_COLOR = '124, 92, 255';
const MOBILE_BREAKPOINT = 768;

// Utility class merger helper
function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}

const createParticleElement = (x: number, y: number, color = DEFAULT_GLOW_COLOR) => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card: HTMLElement, mouseX: number, mouseY: number, glow: number, radius: number) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

interface ParticleCardProps {
  children?: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  style?: React.CSSProperties;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const ParticleCard: React.FC<ParticleCardProps> = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = true,
  enableMagnetism = true
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLElement[]>([]);
  const timeoutsRef = useRef<any[]>([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef<HTMLElement[]>([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;

    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();

    particlesRef.current.forEach(particle => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        }
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;

    if (!particlesInitialized.current) {
      initializeParticles();
    }

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true) as HTMLElement;
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 60,
          y: (Math.random() - 0.5) * 60,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: 'none',
          repeat: -1,
          yoyo: true
        });

        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true
        });
      }, index * 120);

      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;

    const element = cardRef.current;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();

      if (enableTilt) {
        gsap.to(element, {
          rotateX: 4,
          rotateY: 4,
          duration: 0.3,
          ease: 'power2.out',
          transformPerspective: 1000
        });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();

      if (enableTilt) {
        gsap.to(element, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }

      if (enableMagnetism) {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!enableTilt && !enableMagnetism) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: 'power2.out',
          transformPerspective: 1000
        });
      }

      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.04;
        const magnetY = (y - centerY) * 0.04;

        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!clickEffect) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.3) 0%, rgba(${glowColor}, 0.1) 40%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

      element.appendChild(ripple);

      gsap.fromTo(
        ripple,
        {
          scale: 0,
          opacity: 1
        },
        {
          scale: 1,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          onComplete: () => ripple.remove()
        }
      );
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('click', handleClick);

    return () => {
      isHoveredRef.current = false;
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('click', handleClick);
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, clickEffect, glowColor]);

  return (
    <div
      ref={cardRef}
      className={`${className} particle-container`}
      style={{ ...style, position: 'relative', overflow: 'hidden' }}
    >
      {children}
    </div>
  );
};

interface GlobalSpotlightProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
  disableAnimations?: boolean;
  enabled?: boolean;
  spotlightRadius?: number;
  glowColor?: string;
}

const GlobalSpotlight: React.FC<GlobalSpotlightProps> = ({
  gridRef,
  disableAnimations = false,
  enabled = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR
}) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const isInsideSection = useRef(false);

  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `
      position: fixed;
      width: 700px;
      height: 700px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.12) 0%,
        rgba(${glowColor}, 0.06) 15%,
        rgba(${glowColor}, 0.03) 30%,
        rgba(${glowColor}, 0.01) 50%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;

      const section = gridRef.current.closest('.sistemas-stage');
      const rect = section?.getBoundingClientRect();
      const mouseInside =
        rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;

      isInsideSection.current = mouseInside || false;
      const cards = gridRef.current.querySelectorAll('.magic-bento-card');

      if (!mouseInside) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
        cards.forEach(card => {
          (card as HTMLElement).style.setProperty('--glow-intensity', '0');
        });
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance =
          Math.hypot(e.clientX - centerX, e.clientY - centerY) - Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);

        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(cardElement, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      const targetOpacity =
        minDistance <= proximity
          ? 0.8
          : minDistance <= fadeDistance
            ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
            : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      isInsideSection.current = false;
      gridRef.current?.querySelectorAll('.magic-bento-card').forEach(card => {
        (card as HTMLElement).style.setProperty('--glow-intensity', '0');
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

  return null;
};

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

// Sincronia Background Animation Component (Center-Aligned Top SVG)
const SincroniaBackground: React.FC = () => {
  return (
    <div className="sincronia-flow-container">
      <svg className="sincronia-svg" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 70,65 C 70,30 140,15 200,15 C 260,15 330,30 330,65 C 330,100 260,115 200,115 C 140,115 70,100 70,65 Z"
          className="sincronia-flow-line"
        />
        <path
          d="M 70,65 C 70,30 140,15 200,15 C 260,15 330,30 330,65 C 330,100 260,115 200,115 C 140,115 70,100 70,65 Z"
          className="sincronia-flow-line-active"
        />

        <text x="70" y="96" textAnchor="middle" className="sincronia-svg-label">1. FORMATAÇÃO</text>
        <text x="200" y="10" textAnchor="middle" className="sincronia-svg-label">2. OTIMIZAÇÃO</text>
        <text x="330" y="96" textAnchor="middle" className="sincronia-svg-label">3. WHATSAPP</text>
        <text x="200" y="126" textAnchor="middle" className="sincronia-svg-label">4. SSD + MEMÓRIA</text>

        {/* Nodes using foreignObject for HTML components */}
        <foreignObject x="40" y="35" width="60" height="60">
          <div className="sincronia-node-wrapper">
            <div className="sincronia-node-pulse" />
            <div className="sincronia-node-circle">
              <LanguageRoundedIcon className="sincronia-node-icon" />
            </div>
          </div>
        </foreignObject>
        <foreignObject x="170" y="-5" width="60" height="60">
          <div className="sincronia-node-wrapper">
            <div className="sincronia-node-pulse animate-delay-1" />
            <div className="sincronia-node-circle">
              <ComputerRoundedIcon className="sincronia-node-icon" />
            </div>
          </div>
        </foreignObject>
        <foreignObject x="300" y="35" width="60" height="60">
          <div className="sincronia-node-wrapper">
            <div className="sincronia-node-pulse animate-delay-2" />
            <div className="sincronia-node-circle">
              <WhatsAppIcon className="sincronia-node-icon" />
            </div>
          </div>
        </foreignObject>
        <foreignObject x="170" y="75" width="60" height="60">
          <div className="sincronia-node-wrapper">
            <div className="sincronia-node-pulse animate-delay-3" />
            <div className="sincronia-node-circle">
              <StorageRoundedIcon className="sincronia-node-icon" />
            </div>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
};

// Zero Papel Background Animation Component (Center-Aligned Top SVG)
const ZeroPapelBackground: React.FC = () => {
  return (
    <div className="zero-papel-container">
      <svg className="zero-papel-svg" viewBox="0 0 200 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Device/Screen */}
        <rect x="55" y="10" width="90" height="50" rx="6" fill="#07070a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <rect x="61" y="16" width="78" height="38" rx="3" fill="#0c0c0f" />
        
        {/* Screen mock charts (animated) */}
        <rect className="mock-bar mb-1" x="67" y="28" width="6" height="16" rx="1" fill="#7c5cff" />
        <rect className="mock-bar mb-2" x="77" y="28" width="6" height="16" rx="1" fill="#9feaff" />
        <rect className="mock-bar mb-3" x="87" y="28" width="6" height="16" rx="1" fill="#7c5cff" />
        
        <path className="mock-check" d="M106,34 l4,4 l10,-10" stroke="#9feaff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Paper Document */}
        <rect x="70" y="80" width="60" height="46" rx="4" fill="#07070a" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
        <line x1="78" y1="92" x2="110" y2="92" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="78" y1="100" x2="122" y2="100" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="78" y1="108" x2="115" y2="108" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" />

        {/* Laser Scanner Line */}
        <line className="scanning-laser" x1="64" y1="80" x2="136" y2="80" stroke="#9feaff" strokeWidth="2" strokeLinecap="round" />

        {/* Digitize rising particles */}
        <circle className="digitize-particle dp-1" cx="82" cy="78" r="1.5" fill="#9feaff" />
        <circle className="digitize-particle dp-2" cx="95" cy="74" r="2" fill="#7c5cff" />
        <circle className="digitize-particle dp-3" cx="112" cy="76" r="1.2" fill="#9feaff" />
        <circle className="digitize-particle dp-4" cx="88" cy="72" r="1.8" fill="#7c5cff" />
        <circle className="digitize-particle dp-5" cx="106" cy="70" r="2.2" fill="#9feaff" />
      </svg>
    </div>
  );
};

// BentoCard component matching the requested template, adapted to use ParticleCard
interface BentoCardProps extends React.ComponentPropsWithoutRef<"div"> {
  name: string;
  className?: string;
  background?: React.ReactNode;
  Icon?: React.ElementType;
  description: string;
  href: string;
  cta: string;
  particleCount?: number;
  disableAnimations?: boolean;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const BentoCard: React.FC<BentoCardProps> = ({
  name,
  className = '',
  background,
  Icon,
  description,
  href,
  cta,
  particleCount,
  disableAnimations,
  glowColor,
  enableTilt,
  clickEffect,
  enableMagnetism,
  ...props
}) => {
  return (
    <ParticleCard
      className={cn("magic-bento-card bento-card-vertical-layout", className)}
      disableAnimations={disableAnimations}
      particleCount={particleCount}
      glowColor={glowColor}
      enableTilt={enableTilt}
      clickEffect={clickEffect}
      enableMagnetism={enableMagnetism}
      {...props}
    >
      {background && (
        <div className="bento-card-visual-top">
          {background}
        </div>
      )}

      <div className="bento-card-body-bottom">
        <div className="bento-card-content-group">
          <div className="bento-card-header-row">
            {Icon && <Icon className="bento-card-icon" />}
            <h3 className="bento-card-title">{name}</h3>
          </div>
          <p className="bento-card-description">{description}</p>
        </div>

        <div className="bento-card-cta-group">
          <a href={href} className="bento-cta-link">
            {cta}
            <svg className="bento-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </ParticleCard>
  );
};

interface MagicBentoProps {
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  enableTilt?: boolean;
  glowColor?: string;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const MagicBento: React.FC<MagicBentoProps> = ({
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = true,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;

  const baseClassName = enableBorderGlow ? 'magic-bento-card--border-glow' : '';
  const cardStyle = {
    '--glow-color': glowColor
  } as React.CSSProperties;

  return (
    <>
      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisableAnimations}
          enabled={enableSpotlight}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}

      <div className="bento-grid-custom" ref={gridRef}>
        {/* Card 1: Sincronização em Sincronia (col-span-2) */}
        <BentoCard
          name="Suporte completo"
          description="Formatação, instalação de programas, otimização, upgrade de SSD e memória, backup e remoção de vírus."
          className={cn("bento-col-2 bento-row-1", baseClassName)}
          style={cardStyle}
          background={<SincroniaBackground />}
          Icon={SyncRoundedIcon}
          href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico."
          cta="Pedir suporte"
          disableAnimations={shouldDisableAnimations}
          particleCount={particleCount}
          glowColor={glowColor}
          enableTilt={enableTilt}
          clickEffect={clickEffect}
          enableMagnetism={enableMagnetism}
        />

        {/* Card 2: Zero Papel (col-span-1) */}
        <BentoCard
          name="Suporte remoto"
          description="Resolução à distância, com você acompanhando tudo pela tela."
          className={cn("bento-col-1 bento-row-1", baseClassName)}
          style={cardStyle}
          background={<ZeroPapelBackground />}
          Icon={DescriptionRoundedIcon}
          href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico."
          cta="Chamar no WhatsApp"
          disableAnimations={shouldDisableAnimations}
          particleCount={particleCount}
          glowColor={glowColor}
          enableTilt={enableTilt}
          clickEffect={clickEffect}
          enableMagnetism={enableMagnetism}
        />
      </div>
    </>
  );
};

export default MagicBento;
