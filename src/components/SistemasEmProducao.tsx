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
  const crmRef = useRef<HTMLDivElement>(null);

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
          <div className="beam-column beam-column--left">
            <div className="beam-circle" ref={siteRef} aria-label="Site">
              <LanguageRoundedIcon />
            </div>

            <div className="beam-circle" ref={instagramRef} aria-label="Instagram">
              <InstagramIcon />
            </div>

            <div className="beam-circle" ref={mapsRef} aria-label="Google Maps">
              <LocationOnRoundedIcon />
            </div>
          </div>

          <div className="beam-circle beam-circle--main" ref={whatsappRef} aria-label="WhatsApp">
            <WhatsAppIcon />
          </div>

          <div className="beam-circle" ref={crmRef} aria-label="CRM">
            <AnalyticsRoundedIcon />
          </div>

          <AnimatedBeam containerRef={containerRef} fromRef={siteRef} toRef={whatsappRef} curvature={-75} />
          <AnimatedBeam containerRef={containerRef} fromRef={instagramRef} toRef={whatsappRef} />
          <AnimatedBeam containerRef={containerRef} fromRef={mapsRef} toRef={whatsappRef} curvature={75} />
          <AnimatedBeam containerRef={containerRef} fromRef={whatsappRef} toRef={crmRef} reverse />
        </div>
      </div>
    </div>
  );
}
