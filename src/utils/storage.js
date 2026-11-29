import { PRODUCTOS_BASE } from '../data/productos';

export const STORAGE = {
  productos: 'bytestore_productos',
  carrito: 'bytestore_carrito',
  usuarios: 'bytestore_usuarios',
  sesion: 'bytestore_sesion'
};

export function readJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getProductos() {
  const saved = readJSON(STORAGE.productos, null);
  if (Array.isArray(saved) && saved.length) return saved;
  writeJSON(STORAGE.productos, PRODUCTOS_BASE);
  return [...PRODUCTOS_BASE];
}

export function getCarrito() {
  return readJSON(STORAGE.carrito, []);
}

export function getUsuarios() {
  const saved = readJSON(STORAGE.usuarios, null);
  if (Array.isArray(saved)) return saved;
  const iniciales = [
    { id: 1, run: '19011022K', nombres: 'Admin', apellidos: 'ByteStore', correo: 'admin@gmail.com', fechaNacimiento: '1990-01-01', tipo: 'Administrador', region: 'metropolitana', comuna: 'Maipú', direccion: 'Av. Principal 1000', estado: 'Activo' },
    { id: 2, run: '19011023K', nombres: 'Valentina', apellidos: 'Vendedor', correo: 'vendedor@gmail.com', fechaNacimiento: '1995-05-10', tipo: 'Vendedor', region: 'metropolitana', comuna: 'Santiago', direccion: 'Alameda 200', estado: 'Activo' }
  ];
  writeJSON(STORAGE.usuarios, iniciales);
  return iniciales;
}

export function getSession() {
  return readJSON(STORAGE.sesion, null);
}

export function setSession(user) {
  writeJSON(STORAGE.sesion, user);
}