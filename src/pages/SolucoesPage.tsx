import { Link } from "react-router-dom";

import { TextAnimate } from "../components/TextAnimate";
import { TextReveal } from "../components/TextReveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const solutions = [
  ["01", "Presença com clareza", "Sua marca aparece com mensagem certa, visual coerente e o tom que combina com o seu serviço."],
  ["02", "Atendimento que filtra sozinho", "A operação responde, qualifica e leva até a conversa certa — sem você precisar estar online 24h."],
  ["03", "Visão do que está acontecendo", "Indicadores simples do que está funcionando, do que travou e onde faz sentido ajustar."],
] as const;

export function SolucoesPage() {
  useDocumentTitle("Soluções — Prompty");

  return (
    <div className="container page-shell">
      <section className="page-hero" data-reveal>
        <h1 className="sr-only">O que entregamos</h1>
        <p className="section-label">O que entregamos</p>
        <TextReveal highlightWords={["clareza", "operação", "resultado"]}>A estrutura digital para sua marca ganhar clareza, operação e resultado.</TextReveal>
        <TextAnimate
          as="p"
          by="word"
          animation="fadeIn"
          delay={0.4}
          duration={0.35}
          highlightWords={["clareza", "digital", "focar"]}
        >
          {`Organizamos como sua marca aparece, como o atendimento acontece e como você enxerga o que está funcionando — para você focar no que entrega melhor.`}
        </TextAnimate>
      </section>

      <section className="block solutions-section" data-reveal>
        <div className="solution-list">
          {solutions.map(([number, title, description]) => (
            <article className="solution-item glass-border-subtle" key={title} data-reveal>
              <span className="solution-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="conversion-band" data-reveal>
        <p>
          <TextAnimate as="span" by="word" animation="fadeIn" delay={0.2} duration={0.4}>
            {`Quer entender qual frente faz mais sentido começar?`}
          </TextAnimate>
        </p>
        <Link className="btn btn-primary" to="/investimento">Ver investimento</Link>
      </section>
    </div>
  );
}
