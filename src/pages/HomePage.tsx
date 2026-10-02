import { NeonGradientCard } from "../components/NeonGradientCard";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { RainbowButton } from "../components/RainbowButton";
import { SistemasEmProducao } from "../components/SistemasEmProducao";
import { StackCloud } from "../components/StackCloud";
import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const BASE = import.meta.env.BASE_URL;

const process = [
  ["01", "Imersão", "Entramos no seu contexto: oferta, cliente, percepção atual e o que precisa ser comunicado."],
  ["02", "Arquitetura", "Organizamos mensagem, jornada e pontos de conversa antes de desenhar qualquer tela."],
  ["03", "Construção", "Construímos a presença premium com você do lado, validando o que faz sentido."],
  ["04", "Operação", "Acompanhamos a operação ao vivo e ajustamos o que precisa para ela continuar funcionando."],
] as const;

export function HomePage() {
  useDocumentTitle("Prompty — Construímos a base para sua empresa ter autoridade no digital");

  return (
    <div className="page-snap">
      <section className="hero hero-fade" id="hero">
        <p className="hero-kicker">assessoria de tecnologia, marketing e IA</p>
        <div className="container hero-content hero-centered">
          <div className="hero-logo-hero">
            <img src={`${BASE}logo-keycap.webp`} alt="Prompty" />
          </div>
          <div className="hero-actions hero-actions--brand">
            <RainbowButton href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">
              Falar no WhatsApp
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
            <p className="section-label">No mercado atual</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Em um mercado competitivo, quem domina a atenção do espectador sai na frente.`}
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
            highlightWords={["confiança", "começa"]}
          >
            {`Antes de comparar preço, o cliente compara confiança. Se a marca não mostra isso nos primeiros segundos, a conversa nem começa.`}
          </TextAnimate>
        </div>
      </section>

      <section className="snap-block is-center stack-cloud-section">
        <StackCloud />
      </section>

      <section className="snap-block is-left process-section" id="processo">
        <div className="container snap-grid process-snap-grid">
          <div className="snap-copy">
            <p className="section-label">Como a gente trabalha</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Imersão antes de tudo. Construção junto com você. Operação que continua depois.`}
            </TextAnimate>
            <TextAnimate
              as="p"
              by="word"
              animation="fadeIn"
              delay={0.3}
              duration={0.35}
              startOnView
              className="snap-aside"
              highlightWords={["Imersão", "Construção", "Operação"]}
            >
              {`Um processo enxuto onde entramos no seu contexto, montamos a estrutura com você do lado e ficamos acompanhando para ajustar o que precisa.`}
            </TextAnimate>
          </div>
          <ProcessTimeline steps={process} />
        </div>
      </section>

      <section className="snap-block is-center production-section">
        <SistemasEmProducao />
      </section>

      <section className="snap-block is-center promise-section" id="contato">
        <div className="container promise-wrap">
          <div className="promise-stage">
            <NeonGradientCard className="promise-neon-card" borderRadius={34}>
              <p className="section-label">Próximo passo</p>
              <TextAnimate
                as="h2"
                by="word"
                animation="fadeIn"
                delay={0}
                duration={0.35}
                startOnView
                className="snap-title"
              >
                {`Se a sua marca já é boa, ela precisa parecer impossível de ignorar.`}
              </TextAnimate>
              <TextAnimate
                as="p"
                by="word"
                animation="fadeIn"
                delay={0.3}
                duration={0.35}
                startOnView
                className="snap-aside"
                highlightWords={["presença", "operação", "valor"]}
              >
                {`A Prompty entra para organizar presença, design e operação digital. Você continua no que sabe fazer melhor: entregar valor ao cliente.`}
              </TextAnimate>
              <div className="hero-actions">
                <RainbowButton href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">
                  Agendar diagnóstico
                </RainbowButton>
                <a className="btn btn-secondary" href="#solucoes">Ver soluções</a>
              </div>
              <p className="promise-microcopy" data-reveal>
                Uma conversa objetiva para entender onde sua marca está perdendo atenção, clareza ou oportunidade.
              </p>
            </NeonGradientCard>
          </div>
        </div>
      </section>
    </div>
  );
}
