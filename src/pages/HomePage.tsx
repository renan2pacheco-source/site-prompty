import { BeforeAfterSection } from "../components/BeforeAfterSection";
import MagicBento from "../components/MagicBento";
import { NeonGradientCard } from "../components/NeonGradientCard";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { RainbowButton } from "../components/RainbowButton";
import { SistemasEmProducao } from "../components/SistemasEmProducao";
import { StackCloud } from "../components/StackCloud";
import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const BASE = import.meta.env.BASE_URL;

const process = [
  ["01", "Contato", "Você chama no WhatsApp e explica o problema."],
  ["02", "Análise", "Eu avalio o caso e informo o que precisa ser feito."],
  ["03", "Orçamento", "Valor e condições passados antes do início do serviço."],
  ["04", "Entrega", "Serviço concluído e testado, presencial ou remotamente."],
] as const;

export function HomePage() {
  useDocumentTitle("Prompty — Suporte técnico em informática");

  return (
    <div className="page-snap">
      <section className="hero hero-fade" id="hero">
        <p className="hero-kicker">suporte técnico em informática</p>
        <div className="container hero-content hero-centered">
          <div className="hero-logo-hero">
            <img src={`${BASE}logo-prompty-seria-branca.png`} alt="Prompty" />
          </div>
          <div className="hero-actions hero-actions--brand">
            <RainbowButton href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico." target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </RainbowButton>
          </div>
          <div className="hero-scroll-indicator">
            <span className="scroll-text">Role para explorar</span>
            <div className="scroll-mouse">
              <div className="scroll-wheel" />
            </div>
          </div>
        </div>
      </section>

      <section className="snap-block is-left home-impact" id="solucoes">
        <div className="container snap-grid">
          <div className="snap-copy">
            <p className="section-label">Suporte técnico</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Seu computador funcionando de novo.`}
            </TextAnimate>
          </div>
          <TextAnimate
            as="p"
            by="word"
            animation="fadeIn"
            delay={0.3}
            duration={0.35}
            startOnView
            className="snap-aside"
            highlightWords={["WhatsApp", "testada"]}
          >
            {`Formatação, upgrade, remoção de vírus e suporte remoto. Atendimento pelo WhatsApp, do primeiro contato à entrega testada.`}
          </TextAnimate>
        </div>
      </section>

      <section className="snap-block is-center stack-cloud-section">
        <StackCloud />
      </section>

      <section className="snap-block is-center" id="servicos">
        <div className="container">
          <p className="section-label">Serviços</p>
          <MagicBento />
        </div>
      </section>

      <section className="snap-block is-left process-section" id="processo">
        <div className="container snap-grid process-snap-grid">
          <div className="snap-copy">
            <p className="section-label">Como funciona</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Como funciona o atendimento.`}
            </TextAnimate>
            <TextAnimate
              as="p"
              by="word"
              animation="fadeIn"
              delay={0.3}
              duration={0.35}
              startOnView
              className="snap-aside"
              highlightWords={["direto", "perdidas"]}
            >
              {`Simples, direto e sem etapas perdidas. Você explica o problema, recebe o orçamento e aprova antes do serviço começar.`}
            </TextAnimate>
          </div>
          <ProcessTimeline steps={process} />
        </div>
      </section>

      <section className="snap-block is-center">
        <div className="container">
          <BeforeAfterSection />
        </div>
      </section>

      <section className="snap-block is-center production-section">
        <SistemasEmProducao />
      </section>

      <section className="snap-block is-center promise-section" id="contato">
        <div className="container promise-wrap">
          <div className="promise-stage">
            <NeonGradientCard className="promise-neon-card" borderRadius={34}>
              <p className="section-label">Contato</p>
              <TextAnimate
                as="h2"
                by="word"
                animation="fadeIn"
                delay={0}
                duration={0.35}
                startOnView
                className="snap-title"
              >
                {`Fale com a Prompty.`}
              </TextAnimate>
              <TextAnimate
                as="p"
                by="word"
                animation="fadeIn"
                delay={0.3}
                duration={0.35}
                startOnView
                className="snap-aside"
                highlightWords={["WhatsApp", "computador"]}
              >
                {`Chame no WhatsApp e conte o que está acontecendo com o seu computador.`}
              </TextAnimate>
              <div className="hero-actions">
                <RainbowButton href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico." target="_blank" rel="noopener noreferrer">
                  Chamar no WhatsApp
                </RainbowButton>
                <a className="btn btn-secondary" href="#servicos">Ver serviços</a>
              </div>
              <p className="promise-microcopy" data-reveal>
                WhatsApp (69) 99211-4236. Formatação, upgrade, vírus, otimização, sites e suporte remoto.
              </p>
            </NeonGradientCard>
          </div>
        </div>
      </section>
    </div>
  );
}
