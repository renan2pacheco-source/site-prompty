import { WHATSAPP_LABEL, WHATSAPP_URL } from "../content";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <a href="#hero" aria-label="Ir para o início" className="footer-logo-link">
          <img
            src={`${import.meta.env.BASE_URL}logo-prompty-seria-branca.png`}
            alt="Prompty"
            className="footer-logo"
          />
        </a>
        <p className="footer-tagline">
          Prompty Suporte Técnico. Atendimento pelo WhatsApp {WHATSAPP_LABEL}.
        </p>
      </div>

      <div className="footer-nav-links">
        <a href="#solucoes">Serviços</a>
        <a href="#processo">Como funciona</a>
        <a href="#investimento">Investimento</a>
        <a href="#contato">Contato</a>
      </div>

      <div className="footer-right">
        <div className="contacts">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp: {WHATSAPP_LABEL}
          </a>
        </div>
      </div>
    </footer>
  );
}
