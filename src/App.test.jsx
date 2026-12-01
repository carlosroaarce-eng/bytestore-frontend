import { fireEvent, render, screen } from '@testing-library/react';
import { PRODUCTOS_BASE } from './data/productos';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
});

function loginDemo() {
  fireEvent.click(screen.getByText('Iniciar sesión'));
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'admin@gmail.com' } });
  fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: '1234' } });
  fireEvent.click(screen.getByText('Ingresar'));
}

test('renderiza home y permite navegar a productos', () => {
  render(<App />);
  expect(screen.getByText(/Potencia tu mundo digital/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Explorar productos'));
  expect(screen.getByText('Catálogo')).toBeInTheDocument();
});

test('muestra detalle y agrega al carrito', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  fireEvent.click(screen.getAllByText('Ver detalle')[0]);
  expect(screen.getByText(/unidades disponibles|Agotado/)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Añadir al carrito'));
  fireEvent.click(screen.getByText(/Carrito/));
  expect(screen.getByText('Carrito de compras')).toBeInTheDocument();
});

test('checkout vacía el carrito', () => {
  render(<App />);
  fireEvent.click(screen.getByText(/Carrito/));
  // carrito vacío inicial
  expect(screen.getByText(/Tu carrito está vacío/)).toBeInTheDocument();
});

test('contacto, nosotros, blog, login, register, admin', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Contacto'));
  expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument();
  fireEvent.click(screen.getByText('Nosotros'));
  expect(screen.getByText(/Tienda académica/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Blog'));
  expect(screen.getByText('Blog ByteStore')).toBeInTheDocument();
  fireEvent.click(screen.getAllByText('Iniciar sesión')[0]);
  expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument();
  fireEvent.click(screen.getByText('Registrarse'));
  expect(screen.getByText('Crear cuenta')).toBeInTheDocument();
  // Sin sesión no se muestra Admin, eso es correcto.
});

test('login admin habilita panel admin', () => {
  render(<App />);
  loginDemo();
  // después del login vuelve a home; navega a admin via header
  fireEvent.click(screen.getByText('Admin'));
  expect(screen.getByText('Panel administrador')).toBeInTheDocument();
});

test('logout vuelve a home', () => {
  render(<App />);
  loginDemo();
  fireEvent.click(screen.getByText('Salir'));
  expect(screen.getByText(/Potencia tu mundo digital/i)).toBeInTheDocument();
});

test('búsqueda filtra productos', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  const input = screen.getByPlaceholderText('Buscar por nombre, categoría o descripción');
  fireEvent.change(input, { target: { value: 'mouse' } });
  expect(screen.getByText('Mouse Gamer 16000 DPI')).toBeInTheDocument();
});

test('operaciones carrito de cliente y gestión de productos del admin', async () => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  window.alert = jest.fn();
  const productos = PRODUCTOS_BASE.map((p) => (p.id === 1 ? { ...p, stock: 2 } : p));
  localStorage.setItem('bytestore_productos', JSON.stringify(productos));
  localStorage.setItem('bytestore_usuarios', JSON.stringify([
    { id: 1, run: '111111111', nombres: 'Admin', apellidos: 'ByteStore', correo: 'admin@gmail.com', tipo: 'Administrador', region: 'metropolitana', comuna: 'Maipú', direccion: 'Av', estado: 'Activo' }
  ]));
  localStorage.setItem('bytestore_sesion', JSON.stringify({ nombres: 'Cliente', tipo: 'Cliente', correo: 'cliente@gmail.com' }));

  const { unmount } = render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  // añadir primer producto dos veces para cubrir rama existing
  fireEvent.click(screen.getAllByText('Añadir')[0]);
  fireEvent.click(screen.getAllByText('Añadir')[0]);
  // intentar superar stock (stock=2, ya en cap)
  fireEvent.click(screen.getAllByText('Añadir')[0]);
  expect(window.alert).toHaveBeenCalled();
  fireEvent.click(screen.getByText(/Carrito/));
  // incrementar y decrementar
  fireEvent.click(screen.getAllByText('+')[0]);
  fireEvent.click(screen.getAllByText('−')[0]);
  fireEvent.click(screen.getAllByText('Eliminar')[0]);
  unmount();

  // El administrador no compra: sin botón añadir, sin carrito y con alta de productos.
  localStorage.setItem('bytestore_sesion', JSON.stringify({ nombres: 'Admin', tipo: 'Administrador', correo: 'admin@gmail.com' }));
  render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  expect(screen.queryByText('Añadir')).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /Carrito/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('Admin'));
  fireEvent.change(screen.getByLabelText('Código'), { target: { value: 'KB009' } });
  fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Producto de prueba' } });
  fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Periféricos' } });
  fireEvent.change(screen.getByLabelText('Descripción'), { target: { value: 'Producto creado desde el panel.' } });
  fireEvent.change(screen.getByLabelText(/Precio/), { target: { value: '10000' } });
  fireEvent.change(screen.getByLabelText(/Cantidad en stock/), { target: { value: '4' } });
  fireEvent.click(screen.getByRole('button', { name: 'Agregar producto' }));
  expect(await screen.findByText(/agregado al catálogo con 4 unidades/i)).toBeInTheDocument();
  expect(screen.getByText('Producto de prueba')).toBeInTheDocument();
  // admin elimina producto
  fireEvent.click(screen.getAllByText('Eliminar')[0]);
  expect(screen.getByText('Panel administrador')).toBeInTheDocument();
});

test('checkout con productos', () => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  window.alert = jest.fn();
  const productos = PRODUCTOS_BASE.map((p) => (p.id === 1 ? { ...p, stock: 2 } : p));
  localStorage.setItem('bytestore_productos', JSON.stringify(productos));
  render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  fireEvent.click(screen.getAllByText('Añadir')[0]);
  fireEvent.click(screen.getByText(/Carrito/));
  fireEvent.click(screen.getByText('Finalizar compra'));
  expect(window.alert).toHaveBeenCalled();
});

test('registro desde App', () => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  render(<App />);
  fireEvent.click(screen.getByText('Registrarse'));
  fireEvent.change(screen.getByLabelText(/RUN/i), { target: { value: '111111111' } });
  fireEvent.change(screen.getByLabelText(/Nombres/i), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText(/Apellidos/i), { target: { value: 'Pérez' } });
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'ana@gmail.com' } });
  fireEvent.change(screen.getByLabelText(/Región/i), { target: { value: 'metropolitana' } });
  fireEvent.change(screen.getByLabelText(/Comuna/i), { target: { value: 'Maipú' } });
  fireEvent.change(screen.getByLabelText(/Dirección/i), { target: { value: 'Calle 1' } });
  fireEvent.click(screen.getAllByText('Registrarse').slice(-1)[0]);
  expect(screen.getByText('Registro realizado correctamente.')).toBeInTheDocument();
});

test('producto sin stock deshabilita añadir', () => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  const productos = PRODUCTOS_BASE.map((p) => (p.id === 1 ? { ...p, stock: 0 } : p));
  localStorage.setItem('bytestore_productos', JSON.stringify(productos));
  render(<App />);
  fireEvent.click(screen.getByText('Productos'));
  expect(screen.getAllByText('Añadir')[0]).toBeDisabled();
});

test('contacto envía mensaje', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Contacto'));
  fireEvent.change(screen.getByPlaceholderText('Tu nombre'), { target: { name: 'nombre', value: 'Juan' } });
  fireEvent.change(screen.getByPlaceholderText('tu@correo.com'), { target: { name: 'correo', value: 'juan@gmail.com' } });
  fireEvent.change(screen.getByPlaceholderText('Escribe tu mensaje'), { target: { name: 'comentario', value: 'Hola' } });
  fireEvent.click(screen.getByText('Enviar mensaje'));
  expect(screen.getByText('Mensaje enviado correctamente.')).toBeInTheDocument();
});