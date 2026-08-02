import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import { OrbitingCircles } from "./ui/OrbitingCircles";
import { TextAnimate } from "./TextAnimate";

const TikTokIcon = ({ style }: { style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={style}>
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

export function SistemasEmProducao() {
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

      <div className="orbiting-circles-container" data-reveal>
        <span className="orbiting-circles-title">PROMPTY</span>

        {/* Cada ícone na sua própria órbita */}
        <OrbitingCircles
          style={{ width: "38px", height: "38px" }}
          duration={18}
          delay={9}
          radius={60}
        >
          <WhatsAppIcon style={{ color: "#25D366" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "38px", height: "38px" }}
          duration={19}
          delay={0}
          radius={82}
          reverse
        >
          <TikTokIcon style={{ color: "#fff" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "40px", height: "40px" }}
          duration={20}
          delay={10}
          radius={104}
        >
          <InstagramIcon style={{ color: "#E1306C" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "42px", height: "42px" }}
          duration={22}
          delay={0}
          radius={126}
          reverse
        >
          <LanguageRoundedIcon style={{ color: "#9feaff" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "42px", height: "42px" }}
          duration={23}
          delay={11}
          radius={148}
        >
          <AnalyticsRoundedIcon style={{ color: "#9feaff" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "46px", height: "46px" }}
          duration={25}
          delay={0}
          radius={170}
          reverse
        >
          <LocationOnRoundedIcon style={{ color: "#EA4335" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "48px", height: "48px" }}
          duration={26}
          delay={13}
          radius={192}
        >
          <AutoAwesomeRoundedIcon style={{ color: "#9c40ff" }} />
        </OrbitingCircles>
      </div>
    </div>
  );
}
