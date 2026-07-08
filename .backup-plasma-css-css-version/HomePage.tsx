import { Link } from "react-router-dom";

import { DesignGallery } from "../components/DesignGallery";
import { GradientBackground } from "../components/GradientBackground";
import { Highlighter } from "../components/Highlighter";
import { NeonGradientCard } from "../components/NeonGradientCard";
import { PhoneShowcase } from "../components/PhoneShowcase";
import { PlasmaGlow } from "../components/PlasmaGlow";
import { RainbowButton } from "../components/RainbowButton";
import { ShimmerButton } from "../components/ShimmerButton";
import { StaggerReveal } from "../components/StaggerReveal";
import { TextReveal } from "../components/TextReveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const process = [
  ["01", "Imersão", "Entendemos oferta, cliente ideal, percepção atual e o valor que precisa ser comunicado."],
  ["02", "Arquitetura", "Organizamos mensagem, jornada e pontos de conversão antes de desenhar qualquer tela."],
  ["03", "Construção", "Criamos uma presença premium com visual, copy e automações orientadas à conversão."],
  ["04", "Operação", "Entregamos estrutura para sua marca vender melhor, medir intenção e evoluir com clareza."],
] as const;

export function HomePage() {
  useDocumentTitle("Núcleo Digital — Autoridade digital para marcas premium");

  return (
    <main className="page-snap">
      <section className="hero hero-fade" id="hero">
        <GradientBackground />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content" data-reveal>
          <p className="hero-kicker">Autoridade digital para marcas que precisam vender confiança.</p>
          <h1>Construímos a autoridade digital de marcas premium.</h1>
          <p className="hero-copy">
            Design, posicionamento e automação para transformar percepção em conversas comerciais qualificadas.
          </p>
          <div className="hero-actions">
            <RainbowButton href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
              Agendar diagnóstico
            </RainbowButton>
            <ShimmerButton href="/investimento">Ver investimento</ShimmerButton>
          </div>
        </div>
      </section>

      <section className="snap-block is-left home-impact" data-reveal>
        <div className="container snap-grid">
          <div className="snap-copy">
            <p className="section-label">O problema não é só aparecer</p>
            <TextReveal>
              Se a sua marca parece pequena, o cliente de alto valor fecha em outro lugar.
            </TextReveal>
          </div>
          <p className="snap-aside">
            O cliente <Highlighter action="highlight" color="#7c5cff">compara percepção</Highlighter> antes
            de comparar proposta. A primeira impressão já filtra <Highlighter action="underline" color="#9feaff">preço, confiança e urgência</Highlighter>.
          </p>
        </div>
      </section>

      <section className="snap-block is-right home-editorial" data-reveal>
        <div className="container snap-grid">
          <div className="snap-copy">
            <p className="section-label">O que fazemos</p>
            <TextReveal>
              Fazemos sua marca transmitir valor antes da primeira conversa.
            </TextReveal>
            <p className="snap-aside" style={{ marginTop: 24 }}>
              Posicionamento, identidade e <Highlighter action="highlight" color="#7c5cff">direção visual</Highlighter> para
              que cada ponto de contato <Highlighter action="underline" color="#9feaff">pareça tão valioso</Highlighter> quanto o serviço que você entrega.
            </p>
          </div>
          <PhoneShowcase />
        </div>
      </section>

      <section className="snap-block is-left" data-reveal>
        <div className="container snap-grid process-snap-grid">
          <div className="snap-copy">
            <p className="section-label">Como fazemos</p>
            <TextReveal>
              Estratégia primeiro. Design depois. Conversão sempre.
            </TextReveal>
            <p>
              Um processo enxuto para sair do improviso e construir uma presença digital que sustenta{" "}
              <Highlighter action="underline" color="#9feaff">ticket alto</Highlighter>.
            </p>
          </div>
          <StaggerReveal className="process-grid" delay={0.08}>
            {process.map(([number, title, description]) => (
              <article className="process-item glass-border" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="snap-block is-center home-gallery-section" data-reveal>
        <div className="container home-gallery-container">
          <DesignGallery />
        </div>
      </section>

      <section className="snap-block is-center promise-section" data-reveal>
        <div className="container promise-wrap">
          <div className="promise-stage">
            <PlasmaGlow color="#9feaff" opacity={0.5} scale={1.1} className="promise-plasma-css" />
            <NeonGradientCard className="promise-neon-card" borderRadius={34}>
              <p className="section-label">Promessa central</p>
              <TextReveal>
                Marcas que parecem caras vendem mais — antes mesmo de abrir a boca.
              </TextReveal>
              <p>
                A Núcleo constrói a <Highlighter action="highlight" color="#7c5cff">camada digital</Highlighter> que sustenta
                confiança, autoridade e <Highlighter action="underline" color="#9feaff">decisão</Highlighter>.
              </p>
              <div className="hero-actions">
                <RainbowButton href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
                  Quero posicionar minha marca
                </RainbowButton>
                <Link className="btn btn-secondary" to="/solucoes">Ver soluções</Link>
              </div>
            </NeonGradientCard>
          </div>
        </div>
      </section>
    </main>
  );
}
