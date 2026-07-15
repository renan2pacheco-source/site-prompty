import { Link, NavLink } from "react-router-dom";

const navItems = [
  ["/solucoes", "Soluções"],
  ["/investimento", "Investimento"],
  ["/contato", "Contato"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-link" to="/" aria-label="Ir para o início">
          <img src={`${import.meta.env.BASE_URL}brand-nucleo-recorte.png`} alt="Núcleo Digital" className="brand-logo" />
        </Link>
        <div className="header-actions-wrap">
          <nav className="header-nav" aria-label="Navegação principal">
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <a href="https://wa.me/5569992114236" target="_blank" rel="noopener noreferrer" className="btn btn-header-cta">
            Falar com Especialista
          </a>
        </div>
      </div>
    </header>
  );
}
