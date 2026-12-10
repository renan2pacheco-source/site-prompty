import { priceFactors, WHATSAPP_URL } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function InvestimentoPage() {
  useDocumentTitle("Investimento — Prompty Suporte Técnico");

  return (
    <div className="container suporte-page suporte-inner suporte-narrow">
      <section data-reveal>
        <p className="suporte-kicker">Investimento</p>
        <h1>Quanto custa o serviço</h1>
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
      </section>
      <div className="suporte-actions">
        <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Pedir orçamento no WhatsApp
        </a>
      </div>
    </div>
  );
}
