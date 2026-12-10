import { WHATSAPP_LABEL, WHATSAPP_URL } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContatoPage() {
  useDocumentTitle("Contato — Prompty Suporte Técnico");

  return (
    <div className="container suporte-page suporte-inner suporte-narrow">
      <section data-reveal>
        <p className="suporte-kicker">Contato</p>
        <h1>Fale comigo agora</h1>
        <p className="suporte-lead">
          Descreva o que está acontecendo com o seu computador.
          Eu respondo com o diagnóstico e o orçamento.
        </p>
      </section>
      <div className="suporte-actions">
        <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Chamar no WhatsApp: {WHATSAPP_LABEL}
        </a>
      </div>
    </div>
  );
}
