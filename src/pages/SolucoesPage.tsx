import { Link } from "react-router-dom";

import { TextAnimate } from "../components/TextAnimate";
import { TextReveal } from "../components/TextReveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const solutions = [
  ["01", "Formatação", "Instalação limpa do sistema, com os programas essenciais de volta."],
  ["02", "Instalação de programas", "Navegador, pacote de escritório, antivírus e o que você precisar usar."],
  ["03", "Otimização de computador lento", "Ajustes para a máquina voltar a responder no ritmo normal."],
  ["04", "Criação de sites", "Página simples e profissional para o seu negócio."],
  ["05", "Upgrade de SSD e memória", "Troca e instalação das peças certas para a sua máquina."],
  ["06", "Backup e remoção de vírus", "Cópia dos seus arquivos e limpeza das ameaças do sistema."],
  ["07", "Suporte remoto", "Resolução à distância, com você acompanhando tudo."],
] as const;

export function SolucoesPage() {
  useDocumentTitle("Serviços — Prompty Suporte Técnico");

  return (
    <div className="container page-shell">
      <section className="page-hero" data-reveal>
        <h1 className="sr-only">Serviços de suporte técnico</h1>
        <p className="section-label">Serviços</p>
        <TextReveal highlightWords={["computador", "precisa"]}>Tudo o que o seu computador precisa.</TextReveal>
        <TextAnimate
          as="p"
          by="word"
          animation="fadeIn"
          delay={0.4}
          duration={0.35}
          highlightWords={["WhatsApp", "orçamento"]}
        >
          {`Escolha o serviço, chame no WhatsApp e receba o orçamento antes do trabalho começar.`}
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
            {`Quer saber o valor do seu serviço?`}
          </TextAnimate>
        </p>
        <Link className="btn btn-primary" to="/investimento">Ver investimento</Link>
      </section>
    </div>
  );
}
