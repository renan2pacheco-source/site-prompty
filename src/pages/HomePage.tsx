import { priceFactors, services, steps, WHATSAPP_LABEL, WHATSAPP_URL } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const BASE = import.meta.env.BASE_URL;

export function HomePage() {
  useDocumentTitle("Prompty — Suporte técnico em informática");

  return (
    <div className="suporte-page">
      <section className="suporte-hero" id="hero">
        <div className="container">
          <img
            src={`${BASE}logo-prompty-seria-branca.png`}
            alt="Prompty"
            className="suporte-hero-logo"
          />
          <p className="suporte-kicker">Suporte técnico em informática</p>
          <h1>Seu computador funcionando de novo.</h1>
          <p className="suporte-lead">
            Formatação, upgrade, remoção de vírus e suporte remoto.
            Atendimento pelo WhatsApp.
          </p>
          <div className="suporte-actions">
            <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="btn btn-secondary" href="#solucoes">Ver serviços</a>
          </div>
        </div>
      </section>

      <section className="suporte-section" id="solucoes">
        <div className="container">
          <p className="suporte-kicker">Serviços</p>
          <h2>Tudo o que o seu computador precisa</h2>
          <div className="suporte-grid">
            {services.map(([number, title, description]) => (
              <article className="suporte-card" key={title} data-reveal>
                <span className="suporte-card-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="suporte-section suporte-section--alt" id="processo">
        <div className="container">
          <p className="suporte-kicker">Como funciona</p>
          <h2>Simples e direto</h2>
          <ol className="suporte-steps">
            {steps.map(([number, title, description]) => (
              <li key={title} data-reveal>
                <span className="suporte-card-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <div className="suporte-remote" data-reveal>
            <h3>Resolução à distância</h3>
            <p>
              Muitos problemas se resolvem por acesso remoto, com você acompanhando.
              Você resolve de casa, sem levar o computador a lugar nenhum.
            </p>
          </div>
        </div>
      </section>

      <section className="suporte-section" id="investimento">
        <div className="container suporte-narrow">
          <p className="suporte-kicker">Investimento</p>
          <h2>Quanto custa o serviço</h2>
          <p className="suporte-lead">
            Cada caso tem um valor. Cada computador pede um trabalho diferente.
            Você recebe o orçamento antes do serviço começar.
          </p>
          <p className="suporte-factors-title">O valor depende de:</p>
          <ul className="suporte-factors">
            {priceFactors.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="suporte-section suporte-section--alt" id="contato">
        <div className="container suporte-narrow suporte-contact">
          <p className="suporte-kicker">Contato</p>
          <h2>Fale comigo agora</h2>
          <p className="suporte-lead">
            Descreva o que está acontecendo com o seu computador.
            Eu respondo com o diagnóstico e o orçamento.
          </p>
          <div className="suporte-actions">
            <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp: {WHATSAPP_LABEL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
