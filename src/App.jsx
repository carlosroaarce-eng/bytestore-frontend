import { useEffect, useState } from 'react';

import { getProductos, getCarrito, getUsuarios, getSession, setSession as saveSession, writeJSON, STORAGE } from './utils/storage';
import { money } from './utils/money';
import MainTemplate from './components/templates/MainTemplate';
import ProductList from './components/organisms/ProductList';
import CartList from './components/organisms/CartList';
import ContactForm from './components/organisms/ContactForm';
import LoginForm from './components/organisms/LoginForm';
import RegisterForm from './components/organisms/RegisterForm';
import ProductTable from './components/organisms/ProductTable';
import ProductForm from './components/organisms/ProductForm';
import AdminCharts from './components/organisms/AdminCharts';
import Button from './components/atoms/Button';
import { enPruebas, getToken, clearTokens } from './services/api';
import {
  crearOrden, crearProducto, eliminarProducto, enviarContacto, listarOrdenes, listarProductos,
  login as iniciarSesionApi, perfil, registrar as registrarApi
} from './services/bytestoreService';

const IMAGEN_PRODUCTO_DEFECTO = 'https://images.pexels.com/photos/574073/pexels-photo-574073.jpeg?auto=compress&cs=tinysrgb&w=900';

function App() {
  // Estados principales de la aplicación React.
  const [page, setPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState(getProductos);
  const [cart, setCart] = useState(getCarrito);
  const [users, setUsers] = useState(getUsuarios);
  const [session, setSession] = useState(getSession);
  const [orders, setOrders] = useState([]);

  // Persistencia reactiva en localStorage: cada vez que cambia un estado, se guarda.
  useEffect(() => writeJSON(STORAGE.productos, products), [products]);
  useEffect(() => writeJSON(STORAGE.carrito, cart), [cart]);
  useEffect(() => writeJSON(STORAGE.usuarios, users), [users]);

  // Integración REST: el catálogo se obtiene desde el backend y se guarda en caché local.
  useEffect(() => {
    if (enPruebas) return;
    listarProductos()
      .then((data) => {
        if (Array.isArray(data) && data.length) setProducts(data);
      })
      .catch(() => { /* Sin backend se conserva el catálogo local del caso. */ });
  }, []);

  // Sesión persistente: si queda un JWT válido, se restaura el perfil desde /auth/me.
  useEffect(() => {
    if (enPruebas || !getToken()) return;
    perfil()
      .then((usuario) => {
        const sesion = {
          id: usuario.id, correo: usuario.correo, tipo: usuario.tipo,
          nombres: usuario.nombres, apellidos: usuario.apellidos
        };
        saveSession(sesion);
        setSession(sesion);
      })
      .catch(() => {
        localStorage.removeItem(STORAGE.sesion);
        clearTokens();
        setSession(null);
      });
  }, []);

  // Las órdenes se consultan con el JWT del vendedor o administrador.
  useEffect(() => {
    if (enPruebas || page !== 'ordenes') return;
    listarOrdenes().then(setOrders).catch(() => setOrders([]));
  }, [page]);

  // Número total de unidades en el carrito (badge del header).
  const cartCount = cart.reduce((suma, item) => suma + item.cantidad, 0);

  // El administrador y el vendedor son roles de gestión: no compran en la tienda.
  const puedeComprar = !session || session.tipo === 'Cliente';

  // Sugerencias de categoría para el formulario de alta de productos.
  const categorias = [...new Set(products.map((product) => product.categoria).filter(Boolean))];

  function navigate(nextPage, productId = null) {
    if (productId) setSelectedProductId(productId);
    setPage(nextPage);
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---- Lógica del carrito ----
  function addToCart(id) {
    if (!puedeComprar) {
      window.alert('Los usuarios con rol de gestión no pueden agregar productos al carrito.');
      return;
    }

    const product = products.find((p) => p.id === Number(id));
    if (!product || product.stock <= 0) {
      window.alert('Producto sin stock.');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const cantidadActual = existing?.cantidad || 0;
      if (cantidadActual >= product.stock) {
        window.alert('No puedes superar el stock disponible.');
        return prev;
      }
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { id: product.id, nombre: product.nombre, precio: product.precio, imagen: product.imagen, cantidad: 1 }];
    });
  }

  function changeQuantity(id, delta) {
    setCart((prev) => {
      const next = prev.map((item) => {
        if (item.id !== Number(id)) return item;
        const product = products.find((p) => p.id === Number(id));
        const nuevaCantidad = Math.min(product ? product.stock : item.cantidad, item.cantidad + delta);
        return { ...item, cantidad: nuevaCantidad };
      }).filter((item) => item.cantidad > 0);
      return next;
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== Number(id)));
  }

  function clearCart() {
    setCart([]);
  }

  async function checkout() {
    if (!puedeComprar) {
      window.alert('Los usuarios con rol de gestión no pueden finalizar compras.');
      return;
    }
    if (cart.length === 0) return;

    if (!enPruebas) {
      try {
        const orden = await crearOrden(cart.map(({ id, cantidad }) => ({ productoId: id, cantidad })));
        guardarOrdenLocal(orden);
        clearCart();
        listarProductos().then(setProducts).catch(() => {});
        window.alert(`Orden #${orden.id} creada correctamente por ${money(orden.total)}.`);
        return;
      } catch (error) {
        window.alert(error.response?.data?.mensaje || 'No se pudo crear la orden en la API.');
        return;
      }
    }

    guardarOrdenLocal({
      id: Date.now(),
      fecha: new Date().toISOString(),
      total: cart.reduce((s, i) => s + i.precio * i.cantidad, 0),
      estado: 'Pendiente',
      items: cart
    });
    clearCart();
    window.alert('Compra simulada creada correctamente.');
  }

  function guardarOrdenLocal(orden) {
    const guardadas = JSON.parse(localStorage.getItem('bytestore_ordenes') || '[]');
    guardadas.push(orden);
    localStorage.setItem('bytestore_ordenes', JSON.stringify(guardadas));
  }

  // ---- Sesión ----
  async function login(user) {
    // Se elimina password por seguridad antes de guardar la sesión.
    const { password, ...sesion } = user;
    saveSession(sesion);
    setSession(sesion);
    if (sesion.tipo !== 'Cliente') setCart([]);
    navigate('home');

    if (!enPruebas) {
      try {
        const datos = await iniciarSesionApi(user.correo, password);
        const sesionApi = {
          id: datos.id, correo: datos.correo, tipo: datos.tipo,
          nombres: datos.nombres, apellidos: datos.apellidos
        };
        saveSession(sesionApi);
        setSession(sesionApi);
        if (sesionApi.tipo !== 'Cliente') setCart([]);
      } catch (error) {
        window.alert(error.response?.data?.mensaje || 'No se pudo conectar con la API; se mantuvo la sesión local de demostración.');
      }
    }
  }

  function logout() {
    localStorage.removeItem(STORAGE.sesion);
    clearTokens();
    setOrders([]);
    setSession(null);
    navigate('home');
  }

  // ---- Usuarios ----
  function registerUser(newUser) {
    setUsers((prev) => [...prev, newUser]);
    if (!enPruebas) {
      registrarApi({
        run: newUser.run, nombres: newUser.nombres, apellidos: newUser.apellidos,
        correo: newUser.correo, password: newUser.password || '1234',
        fechaNacimiento: newUser.fechaNacimiento, tipo: 'Cliente',
        region: newUser.region, comuna: newUser.comuna, direccion: newUser.direccion
      }).catch((error) => {
        window.alert(error.response?.data?.mensaje || 'No se pudo registrar en la API; el registro quedó solo en local.');
      });
    }
  }

  // ---- Productos admin ----
  async function createProduct(datos) {
    if (session?.tipo !== 'Administrador') {
      return { ok: false, error: 'Solo el administrador puede crear productos.' };
    }

    const producto = {
      ...datos,
      codigo: datos.codigo.toUpperCase(),
      imagen: datos.imagen || IMAGEN_PRODUCTO_DEFECTO
    };

    if (enPruebas) {
      const nuevo = {
        ...producto,
        id: Math.max(0, ...products.map((item) => Number(item.id) || 0)) + 1
      };
      setProducts((prev) => [...prev, nuevo]);
      return { ok: true, producto: nuevo };
    }

    try {
      const nuevo = await crearProducto(producto);
      setProducts((prev) => [...prev.filter((item) => item.id !== nuevo.id), nuevo]
        .sort((a, b) => Number(a.id) - Number(b.id)));
      return { ok: true, producto: nuevo };
    } catch (error) {
      return {
        ok: false,
        error: error.response?.data?.mensaje || 'No se pudo crear el producto en la API.'
      };
    }
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((product) => product.id !== Number(id)));
    if (!enPruebas && session?.tipo === 'Administrador') {
      eliminarProducto(id).catch((error) => {
        window.alert(error.response?.data?.mensaje || 'No se pudo eliminar en la API.');
      });
    }
  }

  const selectedProduct = products.find((product) => product.id === Number(selectedProductId));

  const filteredProducts = products.filter((product) =>
    `${product.nombre} ${product.categoria} ${product.descripcion}`.toLowerCase().includes(search.toLowerCase())
  );

  // Renderizado condicional de cada "página" usando un switch.
  let content = null;
  switch (page) {
    case 'home':
      content = (
        <>
          <section className="hero text-white d-flex align-items-center">
            <div className="container py-5">
              <div className="row align-items-center g-4">
                <div className="col-lg-7">
                  <span className="badge text-bg-warning mb-3">Tecnología para tu setup</span>
                  <h1 className="display-3 fw-bold display-title">Potencia tu mundo digital con ByteStore</h1>
                  <p className="lead opacity-75">Periféricos, monitores, computadores y accesorios para estudiar, trabajar y jugar.</p>
                  <Button variant="light" className="btn-lg" onClick={() => navigate('products')}>Explorar productos</Button>
                </div>
                <div className="col-lg-5">
                  <img className="img-fluid rounded-4 shadow-lg hero-media w-100" src="https://images.pexels.com/photos/4665064/pexels-photo-4665064.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Setup tecnológico" />
                </div>
              </div>
            </div>
          </section>
          <section className="container py-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
              <div>
                <span className="text-uppercase small fw-semibold text-primary">Selección ByteStore</span>
                <h2 className="fw-bold mb-1">Productos destacados</h2>
                <p className="text-secondary mb-0">Actualizados desde JavaScript y listos para el carrito.</p>
              </div>
              <Button variant="outline-dark" onClick={() => navigate('products')}>Ver catálogo completo</Button>
            </div>
            <ProductList products={products.slice(0, 4)} onView={(id) => navigate('detail', id)} onAdd={addToCart} canBuy={puedeComprar} />
          </section>
          <section className="bg-white border-top border-bottom">
            <div className="container py-5">
              <div className="row g-4 align-items-center">
                <div className="col-lg-6">
                  <span className="badge text-bg-dark mb-2">Contenido multimedia</span>
                  <h2 className="fw-bold">Tecnología para inspirar tu setup</h2>
                  <p className="text-secondary">Integramos contenido multimedia dentro de la experiencia de la tienda.</p>
                </div>
                <div className="col-lg-6">
                  <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
                    <iframe src="https://www.youtube.com/embed/Np4FA0TI_Hk" title="Video tecnológico" allowFullScreen loading="lazy"></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      );
      break;
    case 'products':
      content = (
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <h1 className="h2 mb-0">Catálogo</h1>
            <input
              className="form-control"
              style={{ maxWidth: 360 }}
              placeholder="Buscar por nombre, categoría o descripción"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <ProductList products={filteredProducts} onView={(id) => navigate('detail', id)} onAdd={addToCart} canBuy={puedeComprar} />
        </div>
      );
      break;
    case 'detail':
      content = selectedProduct ? (
        <div className="container py-5">
          <div className="row g-4 align-items-center">
            <div className="col-md-6">
              <img className="img-fluid rounded-4 shadow-sm w-100" src={selectedProduct.imagen} alt={selectedProduct.nombre} />
            </div>
          <div className="col-md-6">
            <span className="badge text-bg-dark mb-2">{selectedProduct.categoria}</span>
            <h1 className="display-6 fw-bold">{selectedProduct.nombre}</h1>
            <p className="lead text-secondary">{selectedProduct.descripcion}</p>
            <div className="fs-2 fw-bold mb-2">{money(selectedProduct.precio)}</div>
            <p className={`mb-4 ${selectedProduct.stock <= selectedProduct.stockCritico ? 'text-danger' : 'text-success'}`}>
              {selectedProduct.stock > 0 ? `${selectedProduct.stock} unidades disponibles` : 'Agotado'}
            </p>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              {puedeComprar ? (
                <Button onClick={() => addToCart(selectedProduct.id)} disabled={selectedProduct.stock <= 0}>Añadir al carrito</Button>
              ) : (
                <span className="badge text-bg-secondary p-2">Modo gestión: compra deshabilitada</span>
              )}
              <Button variant="outline-dark" onClick={() => navigate('products')}>Volver</Button>
            </div>
          </div>
        </div>
        </div>
      ) : (
        <div className="alert alert-warning">
          Producto no encontrado. <button className="btn btn-link p-0" onClick={() => navigate('products')}>Volver al catálogo</button>.
        </div>
      );
      break;
    case 'cart':
      content = !puedeComprar ? (
        <div className="container py-5">
          <div className="alert alert-warning">
            <h1 className="h4">Carrito no disponible</h1>
            <p className="mb-3">Los usuarios con rol de gestión no pueden comprar productos. Inicia sesión como cliente para usar el carrito.</p>
            <Button variant="outline-dark" onClick={() => navigate('products')}>Volver al catálogo</Button>
          </div>
        </div>
      ) : (
        <div className="container py-5">
          <h1 className="h2 mb-4">Carrito de compras</h1>
          <CartList
            cart={cart}
            onIncrement={(id) => changeQuantity(id, 1)}
            onDecrement={(id) => changeQuantity(id, -1)}
            onRemove={removeFromCart}
            onClear={clearCart}
            onCheckout={checkout}
          />
        </div>
      );
      break;
    case 'contact':
      content = (
        <div className="container py-5">
          <ContactForm onEnviar={enPruebas ? undefined : enviarContacto} />
        </div>
      );
      break;
    case 'login':
      content = session ? (
        <div className="container py-5"><div className="card p-4 shadow-sm">
          <h2 className="h4">Ya tienes sesión activa</h2>
          <p>{session.nombres} · {session.tipo}</p>
          <Button variant="outline-danger" onClick={logout}>Cerrar sesión</Button>
        </div></div>
      ) : (
        <div className="container py-5"><LoginForm onSuccess={login} /></div>
      );
      break;
    case 'register':
      content = <div className="container py-5"><RegisterForm onRegistered={registerUser} /></div>;
      break;
    case 'admin':
      content = session && (session.tipo === 'Administrador' || session.tipo === 'Vendedor') ? (
        <div className="container py-5">
          <h1 className="h2 mb-4">Panel administrador</h1>
          {session.tipo === 'Administrador' ? (
            <>
              <div className="alert alert-info">
                Modo administrador: puedes gestionar productos y órdenes, pero no realizar compras.
              </div>
              <AdminCharts products={products} />
              <ProductForm onCreate={createProduct} categorias={categorias} />
            </>
          ) : null}
          <ProductTable products={products} onDelete={deleteProduct} session={session} />
        </div>
      ) : (
        <div className="container py-5"><div className="alert alert-danger">Acceso restringido. Inicia sesión como administrador o vendedor.</div></div>
      );
      break;
    case 'ordenes':
      content = session && (session.tipo === 'Administrador' || session.tipo === 'Vendedor') ? (
        <div className="container py-5">
          <h1 className="h2 mb-4">Órdenes</h1>
          {orders.length === 0 ? (
            <div className="alert alert-info">No hay órdenes registradas todavía.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead className="table-dark">
                  <tr><th>#</th><th>Fecha</th><th>Cliente</th><th>Productos</th><th>Total</th><th>Estado</th></tr>
                </thead>
                <tbody>
                  {orders.map((orden) => (
                    <tr key={orden.id}>
                      <td>{orden.id}</td>
                      <td>{new Date(orden.fecha).toLocaleString('es-CL')}</td>
                      <td>{orden.correoCliente}</td>
                      <td>{orden.items.map((item) => `${item.nombre} × ${item.cantidad}`).join(', ')}</td>
                      <td>{money(orden.total)}</td>
                      <td>{orden.estado}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="container py-5"><div className="alert alert-danger">Acceso restringido. Inicia sesión como administrador o vendedor.</div></div>
      );
      break;
    case 'about':
      content = (
        <div className="container py-5">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <span className="badge text-bg-dark mb-2">Nosotros</span>
              <h1 className="fw-bold">ByteStore</h1>
              <p className="text-secondary">Tienda académica de tecnología y accesorios para estudiar, trabajar y jugar. Proyecto DSY1104.</p>
            </div>
            <div className="col-lg-6">
              <img className="img-fluid rounded-4 shadow-sm" src="https://images.pexels.com/photos/574073/pexels-photo-574073.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Tecnología" />
            </div>
          </div>
        </div>
      );
      break;
    case 'blog':
      content = (
        <div className="container py-5">
          <h1 className="fw-bold mb-4">Blog ByteStore</h1>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow-sm">
                <img className="card-img-top" style={{ height: 220, objectFit: 'cover' }} src="https://images.pexels.com/photos/4665064/pexels-photo-4665064.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Setup" />
                <div className="card-body">
                  <h2 className="h5">Tecnología para inspirar tu setup</h2>
                  <p className="text-secondary">Integramos contenido multimedia dentro de la experiencia de la tienda.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
                <iframe src="https://www.youtube.com/embed/Np4FA0TI_Hk" title="Video tecnológico" allowFullScreen loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </div>
      );
      break;
    default:
      content = <div className="alert alert-secondary">Página no encontrada.</div>;
  }

  return (
    <MainTemplate
      cartCount={cartCount}
      session={session}
      currentPage={page}
      onNavigate={navigate}
      onLogout={logout}
    >
      {content}
    </MainTemplate>
  );
}

export default App;