import { useRef } from "react";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import { AnimatedBeam } from "./AnimatedBeam";
import { Plasma } from "./Plasma";
import { TextAnimate } from "./TextAnimate";
import { TextReveal } from "./TextReveal";

export function SistemasEmProducao() {
  const containerRef = useRef<HTMLDivElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const instagramRef = useRef<HTMLDivElement>(null);
  const mapsRef = useRef<HTMLDivElement>(null);
  const whatsappRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  return (
    <div className="sistemas-wrap">
      <header className="sistemas-header" data-reveal>
        <p className="section-label">Operação Integrada</p>
        <TextReveal>
          Canais conectados para sua marca responder no tempo certo.
        </TextReveal>
      </header>

      <TextAnimate
        as="p"
        by="word"
        animation="fadeIn"
        delay={0.5}
        duration={0.45}
        className="sistemas-complement"
        highlightWords={["Site", "Instagram", "Google Maps", "WhatsApp", "CRM"]}
      >
        {`Site, Instagram, Google Maps, WhatsApp e CRM trabalhando juntos para transformar atenção em conversa e conversa em oportunidade.`}
      </TextAnimate>

      <div className="sistemas-stage operation-stage" data-reveal>
        <Plasma color="#9feaff" opacity={0.55} scale={1.25} className="sistemas-plasma" />
        <Plasma color="#7c5cff" opacity={0.45} scale={1.15} className="sistemas-plasma sistemas-plasma--b" />

        <div className="beam-demo" ref={containerRef} aria-label="Integração entre canais digitais">
          {/* Outer icons — positioned radially via CSS grid */}
          <div className="beam-outer beam-outer--tl" ref={siteRef} aria-label="Site">
            <LanguageRoundedIcon />
          </div>

          <div className="beam-outer beam-outer--tr" ref={instagramRef} aria-label="Instagram">
            <InstagramIcon />
          </div>

          <div className="beam-outer beam-outer--bl" ref={mapsRef} aria-label="Google Maps">
            <LocationOnRoundedIcon />
          </div>

          <div className="beam-outer beam-outer--br" ref={whatsappRef} aria-label="WhatsApp">
            <WhatsAppIcon />
          </div>

          {/* Center — Dashboard icon */}
          <div className="beam-center" ref={dashboardRef} aria-label="Dashboard">
            <AnalyticsRoundedIcon />
          </div>

          {/* Beams — outer → center */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={dashboardRef}
            curvature={-40}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9c40ff"
            duration={4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={dashboardRef}
            curvature={40}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9c40ff"
            duration={5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={mapsRef}
            toRef={dashboardRef}
            curvature={-40}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9c40ff"
            duration={4.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={whatsappRef}
            toRef={dashboardRef}
            curvature={40}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9c40ff"
            duration={5.5}
          />

          {/* Interconnection beams — outer ↔ outer for "interconectados" feel */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={instagramRef}
            pathOpacity={0.08}
            pathWidth={1}
            gradientStartColor="#9feaff"
            gradientStopColor="#7c5cff"
            duration={6}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={whatsappRef}
            pathOpacity={0.08}
            pathWidth={1}
            gradientStartColor="#7c5cff"
            gradientStopColor="#ffaa40"
            duration={6.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={whatsappRef}
            toRef={mapsRef}
            pathOpacity={0.08}
            pathWidth={1}
            gradientStartColor="#ffaa40"
            gradientStopColor="#7c5cff"
            duration={5.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={mapsRef}
            toRef={siteRef}
            pathOpacity={0.08}
            pathWidth={1}
            gradientStartColor="#7c5cff"
            gradientStopColor="#9feaff"
            duration={7}
          />
        </div>
      </div>
    </div>
  );
}
