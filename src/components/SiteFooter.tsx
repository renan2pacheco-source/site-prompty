import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { SocialIconButton } from "./SocialIconButton";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <a href="#hero" aria-label="Ir para o início" className="footer-logo-link">
          <img src={`${import.meta.env.BASE_URL}logo-prompty-seria-branca.png`} alt="Prompty" className="footer-logo" />
        </a>
        <p className="footer-tagline">Suporte técnico em informática. Formatação, upgrade, remoção de vírus e suporte remoto.</p>
      </div>

      <div className="footer-nav-links">
        <a href="#solucoes">Serviços</a>
        <a href="#processo">Como funciona</a>
        <a href="#contato">Contato</a>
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
            tooltipAbout="Prompty Suporte Técnico"
            avatarLetter="P"
          />
          <SocialIconButton
            href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico."
            external
            brand="whatsapp"
            icon={<WhatsAppIcon />}
            label="WhatsApp"
            tooltipName="Prompty"
            tooltipHandle="+55 (69) 99211-4236"
            tooltipAbout="Suporte técnico"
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
