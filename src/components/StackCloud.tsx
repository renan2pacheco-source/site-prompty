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
          Computador lento
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          Formatação e limpeza
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--regular">
          Vírus e arquivos em risco
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          Backup e proteção
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--regular">
          Peças que pedem troca
        </h2>
        <h2 className="stack-cloud-line stack-cloud-line--strong">
          SSD e mais memória
        </h2>
      </div>
    </div>
  );
}
