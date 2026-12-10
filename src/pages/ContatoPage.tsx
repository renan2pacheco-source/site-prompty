import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContatoPage() {
  useDocumentTitle("Contato — Prompty Suporte Técnico");

  return (
    <div className="container page-shell">
      <section className="page-hero contact-hero" data-reveal>
        <p className="section-label">Contato</p>
        <h1>Fale com a <span className="destaque">Prompty</span> e conte o problema do seu computador.</h1>
        <TextAnimate as="p" by="word" animation="fadeIn" delay={0.4} duration={0.35} highlightWords={["WhatsApp", "orçamento"]}>
          {`Chame no WhatsApp, explique o que está acontecendo e receba o orçamento antes do serviço começar.`}
        </TextAnimate>
        <div className="hero-actions">
          <a className="btn btn-primary" href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico." target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
          <a className="btn btn-secondary" href="mailto:renan20305@gmail.com">Enviar email</a>
        </div>
      </section>
      <section className="contact-grid" data-reveal>
        <a className="liquid-glass" href="mailto:renan20305@gmail.com">renan20305@gmail.com</a>
        <a className="liquid-glass" href="https://instagram.com/prompty" target="_blank" rel="noopener noreferrer">@prompty</a>
        <a className="liquid-glass" href="tel:+5569992114236">+55 (69) 99211-4236</a>
      </section>
    </div>
  );
}
