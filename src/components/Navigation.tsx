import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

const links = [
  { to: '/#proyectos', label: 'Proyectos', accent: 'green' },
  { to: '/#experiencia', label: 'Experiencia', accent: 'green' },
  { to: '/#stack', label: 'Stack', accent: 'yellow' },
  { to: '/blog', label: 'Blog', accent: 'violet' },
  { to: '/#contacto', label: 'Contacto', accent: 'coral' }
];

export default function Navigation() {
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    if (menuRef.current?.matches(':popover-open')) menuRef.current.hidePopover();
  };

  return (
    <header className="site-header">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <nav className="container site-nav" aria-label="Principal">
        <Link to="/" className="logo" aria-label="Inicio">{'>_'}</Link>

        {/* El popover nativo abre, cierra con Escape y gestiona el foco incluso sin JavaScript */}
        <button type="button" className="nav-toggle" popoverTarget="menu-principal" aria-label="Menú">
          <Menu size={24} aria-hidden="true" />
        </button>
        <div id="menu-principal" ref={menuRef} className="nav-menu" popover="auto">
          <ul className="nav-links">
            {links.map(({ to, label, accent }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`accent-${accent}`}
                  aria-current={to === '/blog' && pathname.startsWith('/blog') ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
