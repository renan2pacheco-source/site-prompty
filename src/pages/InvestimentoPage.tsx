import { BorderBeam } from "../components/BorderBeam";
import { PricingSpotlight } from "../components/PricingSpotlight";
import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const plans = [
  {
    name: "Serviço avulso",
    price: "Sob orçamento",
    description: "Formatação, instalação de programas, otimização ou remoção de vírus.",
    features: ["Análise do caso pelo WhatsApp", "Valor passado antes do serviço", "Entrega testada"],
  },
  {
    name: "Upgrade de hardware",
    price: "Sob orçamento",
    description: "SSD e memória para o computador voltar a responder bem.",
    features: ["Peça certa para a sua máquina", "Instalação e configuração", "Sistema pronto para usar"],
    featured: true,
  },
  {
    name: "Site e suporte remoto",
    price: "Sob orçamento",
    description: "Criação de sites e resolução de problemas à distância.",
    features: ["Página profissional do seu negócio", "Atendimento remoto acompanhado", "Orçamento antes de começar"],
  },
];

export function InvestimentoPage() {
  useDocumentTitle("Investimento — Prompty Suporte Técnico");

  return (
    <div className="container page-shell">
      <section className="page-hero" data-reveal>
        <p className="section-label">Investimento</p>
        <h1>Como funciona o <span className="destaque">orçamento</span> do seu serviço.</h1>
        <TextAnimate as="p" by="word" animation="fadeIn" delay={0.4} duration={0.35} highlightWords={["análise", "antes"]}>
          {`Cada serviço tem um valor definido depois da análise do caso. Você recebe o orçamento antes da aprovação e do início do trabalho.`}
        </TextAnimate>
      </section>

      <section className="block pricing-section" data-reveal>
        <div className="pricing-stage">
          <PricingSpotlight />
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card glass-border ${plan.featured ? "featured liquid-glass-enhanced" : ""}`} key={plan.name} data-reveal>
                {plan.featured ? <BorderBeam duration={5} size={180} borderWidth={1.5} /> : null}
                {plan.featured ? <div className="tag">Upgrade</div> : null}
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
              {`Quer receber o orçamento do seu caso?`}
            </TextAnimate>
          </p>
          <a className="btn btn-primary" href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico." target="_blank" rel="noopener noreferrer">Pedir orçamento no WhatsApp</a>
        </div>
      </section>
    </div>
  );
}
