/**
 * Sinnapse-style text section — typography broken into lines with mixed weights.
 *
 * Reason: icons and float effects removed per request; clean typography remains.
 */
export function StackCloud() {
  return (
    <div className="stack-cloud" data-reveal>
      <div className="stack-cloud-text">
        <h2 className="stack-cloud-line stack-cloud-line--regular">
          Criamos, hospedamos sites,
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          Agentes de IA
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--regular">
          especializados no seu
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          negócio.
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--regular">
          Vantagem competitiva
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          no mercado.
        </h2>
      </div>
    </div>
  );
}
