import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContatoPage() {
  useDocumentTitle("Contato — Prompty");

  return (
    <div className="container page-shell">
      <section className="page-hero contact-hero" data-reveal>
        <p className="section-label">Contato</p>
        <h1>Vamos entender onde sua marca quer <span className="destaque">chegar</span> — e o que está travando esse próximo passo.</h1>
        <TextAnimate as="p" by="word" animation="fadeIn" delay={0.4} duration={0.35} highlightWords={["ouvir", "caminhar"]}>
          {`A primeira conversa é objetiva: entendemos seu momento, encontramos o gargalo e vemos se faz sentido caminhar junto. Sem proposta pronta e sem empurra.`}
        </TextAnimate>
        <div className="hero-actions">
          <a className="btn btn-primary" href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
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
