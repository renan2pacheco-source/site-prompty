import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { SocialIconButton } from "./SocialIconButton";

export function SiteFooter() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-left">
        <Link to="/" aria-label="Ir para o início" className="footer-logo-link">
          <img src={`${import.meta.env.BASE_URL}brand-nucleo-recorte.png`} alt="Núcleo Digital" className="footer-logo" />
        </Link>
        <p className="footer-tagline">Assessoria de posicionamento, design e automação.</p>
      </div>

      <div className="footer-nav-links">
        <Link to="/solucoes">Soluções</Link>
        <Link to="/investimento">Investimento</Link>
        <Link to="/contato">Contato</Link>
      </div>

      <div className="footer-right">
        <div className="footer-socials">
          <SocialIconButton
            href="https://instagram.com/nucleo_digit4l"
            external
            brand="instagram"
            icon={<InstagramIcon />}
            label="Instagram"
            tooltipName="Núcleo Digital"
            tooltipHandle="@nucleo_digit4l"
            tooltipAbout="Cases e bastidores"
            avatarLetter="N"
          />
          <SocialIconButton
            href="https://wa.me/5569992114236"
            external
            brand="whatsapp"
            icon={<WhatsAppIcon />}
            label="WhatsApp"
            tooltipName="Núcleo Digital"
            tooltipHandle="+55 (69) 99211-4236"
            tooltipAbout="Atendimento rápido"
            avatarLetter="N"
          />
        </div>
        <div className="contacts">
          <a href="mailto:renan20305@gmail.com">renan20305@gmail.com</a>
          <a href="tel:+5569992114236">+55 (69) 99211-4236</a>
        </div>
      </div>
    </footer>
  );
}