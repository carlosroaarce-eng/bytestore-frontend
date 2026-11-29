import Header from '../organisms/Header';

// Template: estructura principal de la aplicación.
function MainTemplate({ children, cartCount, session, currentPage, onNavigate, onLogout }) {
  return (
    <>
      <Header
        cartCount={cartCount}
        session={session}
        currentPage={currentPage}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      <main>{children}</main>
      <footer className="bg-dark text-white mt-5 py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between gap-3">
          <p className="mb-0">&copy; 2026 ByteStore. Proyecto académico DSY1104.</p>
          <nav aria-label="Enlaces del pie de página" className="d-flex flex-wrap gap-3">
            <a className="link-light" href="#products" onClick={(e) => { e.preventDefault(); onNavigate('products'); }}>Periféricos</a>
            <a className="link-light" href="#products" onClick={(e) => { e.preventDefault(); onNavigate('products'); }}>Monitores</a>
            <a className="link-light" href="#products" onClick={(e) => { e.preventDefault(); onNavigate('products'); }}>Accesorios</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default MainTemplate;