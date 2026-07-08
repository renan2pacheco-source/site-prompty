import { StaggerReveal } from "./StaggerReveal";
import { TextReveal } from "./TextReveal";

const transformations = [
  {
    before: "Site genérico",
    after: "Site premium",
    beforeHint: "parece template, igual a todos",
    afterHint: "único, memorável, com presença de marca",
  },
  {
    before: "Instagram amador",
    after: "Instagram curado",
    beforeHint: "posts soltos, sem linha editorial",
    afterHint: "atrai o cliente certo antes da conversa",
  },
  {
    before: "Captação passiva",
    after: "Captação ativa",
    beforeHint: "espera o cliente chegar",
    afterHint: "atrai, filtra e qualifica leads",
  },
  {
    before: "Decisão lenta",
    after: "Decisão rápida",
    beforeHint: "lead demora semanas",
    afterHint: "cliente decide em dias",
  },
] as const;

export function BeforeAfterSection() {
  return (
    <div className="before-after-wrap">
      <header className="before-after-header" data-reveal>
        <p className="section-label">A transformação</p>
        <TextReveal>
          Como o cliente te vê. Como ele deveria te ver.
        </TextReveal>
      </header>

      <StaggerReveal className="before-after-grid" delay={0.1}>
        {transformations.map((item) => (
          <article className="before-after-row" key={item.after}>
            <div className="ba-cell ba-before">
              <span className="ba-icon ba-icon--mute" aria-hidden="true">×</span>
              <p className="ba-label">{item.before}</p>
              <p className="ba-hint">{item.beforeHint}</p>
            </div>
            <div className="ba-divider" aria-hidden="true" />
            <div className="ba-cell ba-after">
              <span className="ba-icon ba-icon--check" aria-hidden="true">✓</span>
              <p className="ba-label">{item.after}</p>
              <p className="ba-hint">{item.afterHint}</p>
            </div>
          </article>
        ))}
      </StaggerReveal>
    </div>
  );
}
