import { getCarrito, getProductos, getSession, getUsuarios, setSession, STORAGE } from './storage';

beforeEach(() => {
  localStorage.clear();
});

test('getProductos devuelve base y guarda', () => {
  const products = getProductos();
  expect(products.length).toBe(6);
  expect(localStorage.getItem(STORAGE.productos)).toBeTruthy();
});

test('getCarrito por defecto es array vacío', () => {
  expect(getCarrito()).toEqual([]);
});

test('getUsuarios crea usuarios iniciales', () => {
  const users = getUsuarios();
  expect(users.length).toBe(2);
});

test('setSession y getSession funcionan', () => {
  setSession({ nombres: 'Admin', tipo: 'Administrador' });
  expect(getSession().nombres).toBe('Admin');
});

test('getProductos reutiliza guardado', () => {
  localStorage.setItem(STORAGE.productos, JSON.stringify([{ id: 99, nombre: 'X' }]));
  expect(getProductos()[0].id).toBe(99);
});