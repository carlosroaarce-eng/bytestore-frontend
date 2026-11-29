import Button from '../atoms/Button';

// Organismo: barra de navegación responsiva de ByteStore.
// currentPage controla cuál enlace se marca como activo.
function Header({ cartCount, session, currentPage, onNavigate, onLogout }) {
  const esAdmin = session?.tipo === 'Administrador';
  const esVendedor = session?.tipo === 'Vendedor';

  // El vendedor solo ve catálogo y órdenes: el resto de accesos no aparece en su vista.
  const links = esVendedor
    ? [
        { id: 'products', label: 'Productos' },
        { id: 'ordenes', label: 'Órdenes' }
      ]
    : [
        { id: 'home', label: 'Inicio' },
        { id: 'products', label: 'Productos' },
        { id: 'about', label: 'Nosotros' },
        { id: 'blog', label: 'Blog' },
        { id: 'contact', label: 'Contacto' },
        ...(esAdmin ? [{ id: 'ordenes', label: 'Órdenes' }] : [])
      ];

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark sticky-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold brand-mark" href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
          ByteStore
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Mostrar navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {links.map((link) => (
              <li className="nav-item" key={link.id}>
                <a
                  className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(link.id); }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {esAdmin ? (
              <li className="nav-item">
                <a
                  className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
                  href="#admin"
                  onClick={(e) => { e.preventDefault(); onNavigate('admin'); }}
                >
                  Admin
                </a>
              </li>
            ) : null}
          </ul>
          <div className="d-flex flex-column flex-lg-row gap-2 align-items-lg-center">
            {session ? (
              <>
                <small className="text-white">{session.nombres} · {session.tipo}</small>
                <Button variant="outline-light" className="btn-sm" onClick={onLogout}>Salir</Button>
              </>
            ) : (
              <>
                <Button variant="outline-light" className="btn-sm" onClick={() => onNavigate('login')}>Iniciar sesión</Button>
                <Button variant="light" className="btn-sm text-dark" onClick={() => onNavigate('register')}>Registrarse</Button>
              </>
            )}
            {!esVendedor ? (
              <a className="btn btn-sm btn-warning position-relative" href="#cart" onClick={(e) => { e.preventDefault(); onNavigate('cart'); }}>
                🛒 Carrito <span className="badge text-bg-dark">{cartCount}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;