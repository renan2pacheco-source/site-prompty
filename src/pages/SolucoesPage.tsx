import { services, WHATSAPP_URL } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function SolucoesPage() {
  useDocumentTitle("Serviços — Prompty Suporte Técnico");

  return (
    <div className="container suporte-page suporte-inner">
      <section data-reveal>
        <p className="suporte-kicker">Serviços</p>
        <h1>Tudo o que o seu computador precisa</h1>
        <p className="suporte-lead">
          Formatação, upgrade, remoção de vírus e suporte remoto.
          Atendimento pelo WhatsApp.
        </p>
      </section>
      <section className="suporte-grid" aria-label="Lista de serviços">
        {services.map(([number, title, description]) => (
          <article className="suporte-card" key={title} data-reveal>
            <span className="suporte-card-number">{number}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
      <div className="suporte-actions">
        <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Chamar no WhatsApp
        </a>
      </div>
    </div>
  );
}
