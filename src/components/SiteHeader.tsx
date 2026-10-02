export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-link" href="#hero" aria-label="Ir para o início">
          <img src={`${import.meta.env.BASE_URL}logo-keycap.webp`} alt="Prompty" className="brand-logo" />
        </a>
        <div className="header-actions-wrap">
          <nav className="header-nav" aria-label="Navegação principal">
            <a href="#solucoes">Soluções</a>
            <a href="#processo">Processo</a>
            <a href="#contato">Contato</a>
          </nav>
          <a href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer" className="btn btn-header-cta">
            Falar com Especialista
          </a>
        </div>
      </div>
    </header>
  );
}
