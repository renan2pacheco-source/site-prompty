import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

import { GradientBackground } from "../components/GradientBackground";
import { NeonGradientCard } from "../components/NeonGradientCard";
import { Plasma } from "../components/Plasma";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { RainbowButton } from "../components/RainbowButton";
import { ScrollyCaseShowcase } from "../components/ScrollyCaseShowcase";
import { ShimmerButton } from "../components/ShimmerButton";
import { SistemasEmProducao } from "../components/SistemasEmProducao";
import { SplitText } from "../components/SplitText";
import { TextAnimate } from "../components/TextAnimate";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const BASE = import.meta.env.BASE_URL;

const process = [
  ["01", "Imersão", "Entramos no seu contexto: oferta, cliente, percepção atual e o que precisa ser comunicado."],
  ["02", "Arquitetura", "Organizamos mensagem, jornada e pontos de conversa antes de desenhar qualquer tela."],
  ["03", "Construção", "Construímos a presença premium com você do lado, validando o que faz sentido."],
  ["04", "Operação", "Acompanhamos a operação ao vivo e ajustamos o que precisa para ela continuar funcionando."],
] as const;

const portfolioCases = [
  {
    id: "imob",
    image: `${BASE}cases/01-imob.webp`,
    brand: "Residere",
    brandShort: "Residere",
    headline: "Viver acima do padrão, vender acima do ticket.",
    ctaLabel: "Agendar visita",
    phoneImage: `${BASE}social-feed/strategy.webp`,
    handle: "nucleo.digital",
    caption: "Estratégia visual para fazer a marca parar de ser só mais uma no feed.",
    postLabel: "Estratégia",
    stats: "2.8k curtidas",
    accent: "#9feaff",
    navIcon: "home",
    topTag: "Imobiliário",
    category: "Websites modernos",
    serviceLabel: "Websites modernos",
    miniHeadline: "Sites que vendem antes da primeira conversa.",
    primaryAction: "Ver landing",
    secondaryAction: "Briefing",
    logoSrc: `${BASE}logos/residere-mark.png`,
    brandDisplay: "Residere",
    heroFont: "realestate",
    buttonStyle: "realestate",
    tone: "webstudio",
  },
  {
    id: "food",
    image: `${BASE}cases/02-food.webp`,
    brand: "Bom Burger",
    brandShort: "Bom Burger",
    headline: "Bons momentos, sempre — do cardápio ao delivery.",
    ctaLabel: "Reservar mesa",
    phoneImage: `${BASE}social-feed/attention.webp`,
    handle: "nucleo.digital",
    caption: "Design que prende atenção antes da pessoa decidir continuar rolando.",
    postLabel: "Atenção",
    stats: "3.4k curtidas",
    accent: "#f5a623",
    navIcon: "fork",
    topTag: "Gastronomia",
    category: "Identidade visual",
    serviceLabel: "Identidade visual",
    miniHeadline: "Burger artesanal com marca de respeito.",
    primaryAction: "Ver cardápio",
    secondaryAction: "Delivery",
    logoSrc: `${BASE}logos/bom-burger-mark.png`,
    brandDisplay: "Bom Burger",
    heroFont: "burger",
    buttonStyle: "burger",
    tone: "brandpack",
  },
  {
    id: "fit",
    image: `${BASE}cases/03-fit.webp`,
    brand: "Vértice",
    brandShort: "Vértice",
    headline: "Disciplina, foco, constância. Resultados reais.",
    ctaLabel: "Matricule-se",
    phoneImage: `${BASE}social-feed/communication.webp`,
    handle: "nucleo.digital",
    caption: "Negócio bom também precisa comunicar bem. Visual é presença de marca.",
    postLabel: "Comunicação",
    stats: "1.9k curtidas",
    accent: "#a78bfa",
    navIcon: "dumbbell",
    topTag: "Fitness",
    category: "Social media kit",
    serviceLabel: "Social media kit",
    miniHeadline: "Treino forte. Presença mais forte ainda.",
    primaryAction: "Começar treino",
    secondaryAction: "Planos",
    logoSrc: `${BASE}logos/vertice-mark.png`,
    brandDisplay: "Vértice",
    heroFont: "fitness",
    buttonStyle: "fitness",
    tone: "socialkit",
  },
  {
    id: "eyes",
    image: `${BASE}cases/04-eyes.webp`,
    brand: "Lente",
    brandShort: "Lente",
    headline: "Enxergue o que realmente importa para o seu cliente.",
    ctaLabel: "Ver coleção",
    phoneImage: `${BASE}social-feed/visibility.webp`,
    handle: "nucleo.digital",
    caption: "Quem não é visto não é lembrado. Social media precisa ter impacto.",
    postLabel: "Visibilidade",
    stats: "4.1k curtidas",
    accent: "#f8d77b",
    navIcon: "glasses",
    topTag: "Eyewear",
    category: "Campanhas e anúncios",
    serviceLabel: "Campanhas e anúncios",
    miniHeadline: "Óculos com precisão, leveza e estilo.",
    primaryAction: "Ver coleção",
    secondaryAction: "Consulta",
    logoSrc: `${BASE}logos/lente-mark.png`,
    brandDisplay: "Lente",
    heroFont: "optical",
    buttonStyle: "optical",
    tone: "campaign",
  },
] as const;

export function HomePage() {
  useDocumentTitle("Núcleo Digital — Construímos a base para sua empresa ter autoridade no digital");

  return (
    <div className="page-snap">
      <section className="hero hero-fade" id="hero">
        <GradientBackground />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <p className="hero-kicker">Assessoria de tecnologia para empresas e clínicas premium.</p>
          <SplitText
            tag="h1"
            text="Construímos a base para que sua empresa seja vista e tenha autoridade no mercado digital."
            highlightWords={["vista", "autoridade"]}
            static
          />
          <TextAnimate
            as="p"
            by="word"
            animation="blurInUp"
            delay={0.4}
            duration={0.5}
            className="hero-copy"
            highlightWords={["presença", "operação"]}
            static
          >
            {`Atuamos como um consultor de negócios, do nosso lado do balcão. Cuidamos de presença, dados e operação para que sua marca seja encontrada, entendida e fechada por quem está pronto para comprar.`}
          </TextAnimate>
          <div className="hero-actions">
            <RainbowButton href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">
              Agendar diagnóstico
            </RainbowButton>
            <ShimmerButton href={`${BASE}investimento`}>Ver planos</ShimmerButton>
          </div>
        </div>
      </section>

      <section className="snap-block is-left home-impact">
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
              {`A maioria das marcas não perde cliente por falta de qualidade — perde por falta de clareza.`}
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
            highlightWords={["compara", "confiança", "nem", "começa"]}
          >
            {`Antes de comparar preço, o cliente compara confiança. Se a marca não mostra isso nos primeiros segundos, a conversa nem começa.`}
          </TextAnimate>
        </div>
      </section>

      <section className="snap-block portfolio-section">
        <div className="container portfolio-wrap">
          <div className="portfolio-head">
            <p className="section-label">Portfólio</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Projetos que fazem a marca ser percebida com a força que ela já tem.`}
            </TextAnimate>
            <TextAnimate
              as="p"
              by="word"
              animation="fadeIn"
              delay={0.3}
              duration={0.35}
              startOnView
              highlightWords={["clareza", "confiança", "conversa"]}
            >
              {`Cada tela organiza clareza, confiança e intenção para que o cliente entenda valor antes mesmo da primeira conversa.`}
            </TextAnimate>
          </div>

          <div className="portfolio-grid">
            {portfolioCases.map((item, index) => (
              <article
                className={`portfolio-card portfolio-card--${index + 1} portfolio-card--${item.tone}`}
                key={item.id}
                style={{ "--portfolio-accent": item.accent } as CSSProperties}
                data-reveal
              >
                <a href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer" aria-label={`Conversar sobre um projeto como ${item.brand}`}>
                  <div className="portfolio-image-wrap">
                    <img src={item.image} alt={`Projeto ${item.brand}`} loading={index === 0 ? "eager" : "lazy"} />
                    <div className="portfolio-mini-hero" aria-hidden="true">
                      <header className="portfolio-mini-topbar">
                        <span className="portfolio-mini-brand">
                          <img className="portfolio-mini-logo" src={item.logoSrc} alt="" />
                          {item.brandDisplay}
                        </span>
                        <span className="portfolio-mini-service">{item.serviceLabel}</span>
                      </header>

                      <div className="portfolio-mini-body">
                        <h4 className={`portfolio-mini-title portfolio-mini-title--${item.heroFont}`}>{item.miniHeadline}</h4>
                        <div className="portfolio-mini-actions">
                          <span className={`portfolio-mini-button portfolio-mini-button--primary portfolio-mini-button--${item.buttonStyle}`}>
                            {item.primaryAction}
                          </span>
                          <span className={`portfolio-mini-button portfolio-mini-button--ghost portfolio-mini-button--${item.buttonStyle}`}>
                            {item.secondaryAction}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="portfolio-info">
                    <span>{item.serviceLabel}</span>
                    <h3>{item.brand}</h3>
                    <p>{item.headline}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="snap-block is-right iphone-support-section">
        <div className="container snap-grid">
          <ScrollyCaseShowcase slides={portfolioCases} />
          <div className="snap-copy">
            <p className="section-label">Mídias sociais</p>
            <TextAnimate
              as="h2"
              by="word"
              animation="fadeIn"
              delay={0}
              duration={0.35}
              startOnView
              className="snap-title"
            >
              {`Design que para o scroll e faz a pessoa querer olhar de novo.`}
            </TextAnimate>
            <TextAnimate
              as="p"
              by="word"
              animation="fadeIn"
              delay={0.3}
              duration={0.35}
              startOnView
              className="snap-aside"
              highlightWords={["scroll", "curiosidade", "gatilhos", "olhar"]}
            >
              {`Nas redes, o design precisa parar o scroll. Contraste, ritmo e hierarquia criam curiosidade e fazem a pessoa querer olhar de novo.`}
            </TextAnimate>
          </div>
        </div>
      </section>

      <section className="snap-block is-left process-section">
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
              highlightWords={["ajustar"]}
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

      <section className="snap-block is-center promise-section">
        <div className="container promise-wrap">
          <div className="promise-stage">
            <Plasma color="#9feaff" opacity={0.24} scale={0.96} mouseInteractive={false} className="promise-plasma" />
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
                highlightWords={["presença", "design", "operação", "valor"]}
              >
                {`A Núcleo entra para organizar presença, design e operação digital. Você continua no que sabe fazer melhor: entregar valor ao cliente.`}
              </TextAnimate>
              <div className="hero-actions">
                <RainbowButton href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer">
                  Agendar diagnóstico
                </RainbowButton>
                <Link className="btn btn-secondary" to="/solucoes">Ver soluções</Link>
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
