import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { SocialIconButton } from "./SocialIconButton";

export function SiteFooter() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-left">
        <Link to="/" aria-label="Ir para o início" className="footer-logo-link">
          <img src={`${import.meta.env.BASE_URL}brand-prompty-recorte.png`} alt="Prompty" className="footer-logo" />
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
            href="https://instagram.com/prompty"
            external
            brand="instagram"
            icon={<InstagramIcon />}
            label="Instagram"
            tooltipName="Prompty"
            tooltipHandle="@prompty"
            tooltipAbout="Cases e bastidores"
            avatarLetter="P"
          />
          <SocialIconButton
            href="https://wa.me/5569992114236"
            external
            brand="whatsapp"
            icon={<WhatsAppIcon />}
            label="WhatsApp"
            tooltipName="Prompty"
            tooltipHandle="+55 (69) 99211-4236"
            tooltipAbout="Atendimento rápido"
            avatarLetter="P"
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