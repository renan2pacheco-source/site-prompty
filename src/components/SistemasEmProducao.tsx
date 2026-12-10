import BackupRoundedIcon from "@mui/icons-material/BackupRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import ComputerRoundedIcon from "@mui/icons-material/ComputerRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import MemoryRoundedIcon from "@mui/icons-material/MemoryRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import { OrbitingCircles } from "./ui/OrbitingCircles";
import { TextAnimate } from "./TextAnimate";

export function SistemasEmProducao() {
  return (
    <div className="sistemas-wrap">
      <header className="sistemas-header" data-reveal>
        <p className="section-label">Serviços</p>
        <TextAnimate
          as="h2"
          by="word"
          animation="fadeIn"
          delay={0}
          duration={0.35}
          className="snap-title"
        >
          Todos os serviços em um só lugar.
        </TextAnimate>
      </header>

      <TextAnimate
        as="p"
        by="word"
        animation="fadeIn"
        delay={0.3}
        duration={0.45}
        className="sistemas-complement"
        highlightWords={["Formatação", "SSD", "memória", "vírus", "remoto"]}
      >
        {`Formatação, programas, otimização, sites, upgrade de SSD e memória, backup, remoção de vírus e suporte remoto.`}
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
          <ComputerRoundedIcon style={{ color: "#fff" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "40px", height: "40px" }}
          duration={20}
          delay={10}
          radius={104}
        >
          <BugReportRoundedIcon style={{ color: "#ff5c7a" }} />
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
          <StorageRoundedIcon style={{ color: "#9feaff" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "46px", height: "46px" }}
          duration={25}
          delay={0}
          radius={170}
          reverse
        >
          <MemoryRoundedIcon style={{ color: "#ffd166" }} />
        </OrbitingCircles>
        <OrbitingCircles
          style={{ width: "48px", height: "48px" }}
          duration={26}
          delay={13}
          radius={192}
        >
          <BackupRoundedIcon style={{ color: "#9c40ff" }} />
        </OrbitingCircles>
      </div>
    </div>
  );
}
