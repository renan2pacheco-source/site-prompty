export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-link" href="#hero" aria-label="Ir para o início">
          <img src={`${import.meta.env.BASE_URL}logo-prompty-seria-branca.png`} alt="Prompty" className="brand-logo" />
        </a>
        <div className="header-actions-wrap">
          <nav className="header-nav" aria-label="Navegação principal">
            <a href="#solucoes">Serviços</a>
            <a href="#processo">Como funciona</a>
            <a href="#contato">Contato</a>
          </nav>
          <a href="https://wa.me/5569992114236?text=Ol%C3%A1!%20Preciso%20de%20suporte%20t%C3%A9cnico." target="_blank" rel="noopener noreferrer" className="btn btn-header-cta">
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
