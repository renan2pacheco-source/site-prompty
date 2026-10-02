import { BorderBeam } from "../components/BorderBeam";
import { PricingSpotlight } from "../components/PricingSpotlight";
import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const plans = [
  {
    name: "Presença Essencial",
    price: "R$ 1.497",
    description: "Para tirar sua marca do papel com a cara e a mensagem certas.",
    features: ["Landing clara e cuidada", "Copy institucional revisada", "Direção visual consistente"],
  },
  {
    name: "Operação Conectada",
    price: "R$ 1.997",
    description: "A escolha de quem quer presença, atendimento e leads entrando todo dia.",
    features: ["Estrutura estratégica", "Atendimento que qualifica sozinho", "Captação pensada junto"],
    featured: true,
  },
  {
    name: "Operação Inteligente",
    price: "R$ 4.497",
    description: "Para marcas que precisam de integrações, automação e acompanhamento mais próximo.",
    features: ["Fluxos sob medida", "Integrações conectadas", "Painel compartilhado com você"],
  },
];

export function InvestimentoPage() {
  useDocumentTitle("Investimento — Prompty");

  return (
    <div className="container page-shell">
      <section className="page-hero" data-reveal>
        <p className="section-label">Investimento</p>
        <h1>Escolha o nível de <span className="destaque">estrutura</span> que sua marca precisa agora.</h1>
        <TextAnimate as="p" by="word" animation="fadeIn" delay={0.4} duration={0.35} highlightWords={["presença", "operação", "maioria"]}>
          {`Começamos pelo gargalo mais importante e construímos a próxima camada com você: presença clara, atendimento conectado ou uma operação inteligente.`}
        </TextAnimate>
      </section>

      <section className="block pricing-section" data-reveal>
        <div className="pricing-stage">
          <PricingSpotlight />
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card glass-border ${plan.featured ? "featured liquid-glass-enhanced" : ""}`} key={plan.name} data-reveal>
                {plan.featured ? <BorderBeam duration={5} size={180} borderWidth={1.5} /> : null}
                {plan.featured ? <div className="tag">Mais escolhido</div> : null}
                <h3>{plan.name}</h3>
                <div className="price">{plan.price}</div>
                <TextAnimate as="p" by="word" animation="fadeIn" delay={0.4} duration={0.35}>
                  {plan.description}
                </TextAnimate>
                <ul className="features">
                  {plan.features.map((feature) => (
                    <li key={feature}><span className="check">✓</span>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <div className="conversion-band" data-reveal>
          <p>
            <TextAnimate as="span" by="word" animation="fadeIn" delay={0.2} duration={0.4}>
              {`Quer entender qual plano combina com a sua operação?`}
            </TextAnimate>
          </p>
          <a className="btn btn-primary" href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">Conversar com a Prompty</a>
        </div>
      </section>
    </div>
  );
}
