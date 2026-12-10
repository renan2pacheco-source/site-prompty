import { StaggerReveal } from "./StaggerReveal";
import { TextReveal } from "./TextReveal";

const transformations = [
  {
    before: "Computador lento",
    after: "Computador otimizado",
    beforeHint: "travando para abrir programas",
    afterHint: "respondendo no ritmo normal",
  },
  {
    before: "Sistema com vírus",
    after: "Sistema limpo",
    beforeHint: "ameaças e arquivos em risco",
    afterHint: "limpeza feita e backup guardado",
  },
  {
    before: "HD cheio e antigo",
    after: "SSD instalado",
    beforeHint: "inicialização demorada",
    afterHint: "peça certa instalada e testada",
  },
  {
    before: "Problema sem solução",
    after: "Suporte remoto",
    beforeHint: "você parado esperando",
    afterHint: "resolução à distância, acompanhando tudo",
  },
] as const;

export function BeforeAfterSection() {
  return (
    <div className="before-after-wrap">
      <header className="before-after-header" data-reveal>
        <p className="section-label">Antes e depois</p>
        <TextReveal>
          O problema. O computador funcionando de novo.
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
