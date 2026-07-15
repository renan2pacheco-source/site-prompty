import { useRef } from "react";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import { AnimatedBeam } from "./AnimatedBeam";
import { TextAnimate } from "./TextAnimate";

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
        <TextAnimate
          as="h2"
          by="word"
          animation="fadeIn"
          delay={0}
          duration={0.35}
          className="snap-title"
        >
          Canais conectados para sua marca responder no tempo certo.
        </TextAnimate>
      </header>

      <TextAnimate
        as="p"
        by="word"
        animation="fadeIn"
        delay={0.3}
        duration={0.45}
        className="sistemas-complement"
        highlightWords={["Site", "Instagram", "Google Maps", "WhatsApp", "CRM"]}
      >
        {`Site, Instagram, Google Maps, WhatsApp e CRM trabalhando juntos para transformar atenção em conversa e conversa em oportunidade.`}
      </TextAnimate>

      <div className="sistemas-stage" data-reveal>
        <div className="beam-demo neuron-map" ref={containerRef} aria-label="Integração entre canais digitais">
          <span className="neuron-aura" aria-hidden="true" />
          <svg className="neuron-web" viewBox="0 0 900 620" aria-hidden="true" preserveAspectRatio="none">
            <path d="M 182 212 C 286 96, 462 82, 640 172" />
            <path d="M 640 172 C 768 234, 814 358, 704 450" />
            <path d="M 704 450 C 568 548, 372 540, 216 450" />
            <path d="M 216 450 C 126 356, 104 262, 182 212" />
            <path d="M 182 212 C 342 268, 438 330, 468 326" />
            <path d="M 640 172 C 566 238, 528 286, 468 326" />
            <path d="M 216 450 C 340 406, 406 360, 468 326" />
            <path d="M 704 450 C 616 404, 542 364, 468 326" />
            <path d="M 250 196 C 370 162, 530 182, 674 282" />
            <path d="M 182 372 C 330 510, 566 500, 746 330" />
            <path d="M 346 174 C 410 256, 488 386, 582 496" />
            <path d="M 318 486 C 354 334, 494 210, 592 142" />
          </svg>
          <span className="neuron-speck neuron-speck--a" aria-hidden="true" />
          <span className="neuron-speck neuron-speck--b" aria-hidden="true" />
          <span className="neuron-speck neuron-speck--c" aria-hidden="true" />
          <span className="neuron-speck neuron-speck--d" aria-hidden="true" />
          <span className="neuron-speck neuron-speck--e" aria-hidden="true" />

          <div className="beam-outer beam-outer--site" ref={siteRef} aria-label="Site">
            <LanguageRoundedIcon />
          </div>

          <div className="beam-outer beam-outer--instagram" ref={instagramRef} aria-label="Instagram">
            <InstagramIcon />
          </div>

          <div className="beam-outer beam-outer--maps" ref={mapsRef} aria-label="Google Maps">
            <LocationOnRoundedIcon />
          </div>

          <div className="beam-outer beam-outer--whatsapp" ref={whatsappRef} aria-label="WhatsApp">
            <WhatsAppIcon />
          </div>

          <div className="beam-center" ref={dashboardRef} aria-label="Dashboard">
            <AnalyticsRoundedIcon />
          </div>

          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={dashboardRef}
            curvature={-78}
            pathOpacity={0.18}
            pathWidth={1.8}
            gradientStartColor="#9feaff"
            gradientStopColor="#9c40ff"
            duration={4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={dashboardRef}
            curvature={88}
            pathOpacity={0.16}
            pathWidth={1.8}
            gradientStartColor="#9feaff"
            gradientStopColor="#ffaa40"
            duration={5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={mapsRef}
            toRef={dashboardRef}
            curvature={84}
            pathOpacity={0.15}
            pathWidth={1.8}
            gradientStartColor="#7c5cff"
            gradientStopColor="#9c40ff"
            duration={4.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={whatsappRef}
            toRef={dashboardRef}
            curvature={-92}
            pathOpacity={0.16}
            pathWidth={1.8}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9feaff"
            duration={5.5}
          />

          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={instagramRef}
            curvature={42}
            pathOpacity={0.1}
            pathWidth={1}
            gradientStartColor="#9feaff"
            gradientStopColor="#7c5cff"
            duration={6}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={whatsappRef}
            curvature={-66}
            pathOpacity={0.09}
            pathWidth={1}
            gradientStartColor="#7c5cff"
            gradientStopColor="#ffaa40"
            duration={6.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={whatsappRef}
            toRef={mapsRef}
            curvature={-38}
            pathOpacity={0.1}
            pathWidth={1}
            gradientStartColor="#ffaa40"
            gradientStopColor="#7c5cff"
            duration={5.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={mapsRef}
            toRef={siteRef}
            curvature={54}
            pathOpacity={0.09}
            pathWidth={1}
            gradientStartColor="#7c5cff"
            gradientStopColor="#9feaff"
            duration={7}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={whatsappRef}
            curvature={120}
            pathOpacity={0.075}
            pathWidth={1}
            gradientStartColor="#9feaff"
            gradientStopColor="#ffaa40"
            duration={8}
            reverse
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={mapsRef}
            curvature={-128}
            pathOpacity={0.075}
            pathWidth={1}
            gradientStartColor="#7c5cff"
            gradientStopColor="#9feaff"
            duration={8.5}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={siteRef}
            toRef={mapsRef}
            curvature={-26}
            pathOpacity={0.06}
            pathWidth={0.9}
            gradientStartColor="#9feaff"
            gradientStopColor="#7c5cff"
            duration={9}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={instagramRef}
            toRef={whatsappRef}
            curvature={28}
            pathOpacity={0.06}
            pathWidth={0.9}
            gradientStartColor="#ffaa40"
            gradientStopColor="#9c40ff"
            duration={9.5}
            reverse
          />
        </div>
      </div>
    </div>
  );
}
