jest.mock('./api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  },
  setTokens: jest.fn(),
  clearTokens: jest.fn(),
  getToken: jest.fn(() => 'token-de-prueba'),
  getRefreshToken: jest.fn(() => 'refresh-de-prueba'),
  enPruebas: false
}));

import api, { clearTokens, setTokens } from './api';
import * as servicio from './bytestoreService';

beforeEach(() => {
  jest.clearAllMocks();
});

test('login publica credenciales y persiste ambos tokens', async () => {
  api.post.mockResolvedValue({
    data: { token: 'access', refreshToken: 'refresh', tipo: 'Administrador', correo: 'admin@gmail.com' }
  });

  const respuesta = await servicio.login('admin@gmail.com', '1234');

  expect(api.post).toHaveBeenCalledWith('/auth/login', { correo: 'admin@gmail.com', password: '1234' });
  expect(setTokens).toHaveBeenCalledWith('access', 'refresh');
  expect(respuesta.tipo).toBe('Administrador');
});

test('listarProductos usa el endpoint versionado y reenvía el filtro', async () => {
  api.get.mockResolvedValue({ data: [{ id: 1, nombre: 'Mouse' }] });

  const productos = await servicio.listarProductos('mouse');

  expect(api.get).toHaveBeenCalledWith('/productos', { params: { filtro: 'mouse' } });
  expect(productos).toHaveLength(1);
});

test('crearOrden envía productoId y cantidad al backend', async () => {
  api.post.mockResolvedValue({ data: { id: 7, total: 90000, estado: 'Pendiente' } });

  const orden = await servicio.crearOrden([{ productoId: 1, cantidad: 2 }]);

  expect(api.post).toHaveBeenCalledWith('/ordenes', { items: [{ productoId: 1, cantidad: 2 }] });
  expect(orden.total).toBe(90000);
});

test('logout elimina el token JWT del navegador', () => {
  servicio.logout();
  expect(clearTokens).toHaveBeenCalledTimes(1);
});

test('eliminarProducto usa DELETE y las órdenes se consultan con GET', async () => {
  api.delete.mockResolvedValue({});
  api.get.mockResolvedValue({ data: [] });

  await servicio.eliminarProducto(3);
  const ordenes = await servicio.listarOrdenes();

  expect(api.delete).toHaveBeenCalledWith('/productos/3');
  expect(api.get).toHaveBeenCalledWith('/ordenes');
  expect(ordenes).toEqual([]);
});
