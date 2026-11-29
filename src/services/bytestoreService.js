import api, { clearTokens, getRefreshToken, getToken, setTokens } from './api';

// Servicios REST consumidos por App.jsx. Todas las rutas son relativas a /api/v1.

export async function login(correo, password) {
  const { data } = await api.post('/auth/login', { correo, password });
  setTokens(data.token, data.refreshToken);
  return data;
}

export async function registrar(usuario) {
  const { data } = await api.post('/auth/registro', usuario);
  return data;
}

export async function perfil() {
  const { data } = await api.get('/auth/me');
  return data;
}

export function logout() {
  clearTokens();
}

export async function listarProductos(filtro) {
  const { data } = await api.get('/productos', filtro ? { params: { filtro } } : {});
  return data;
}

export async function obtenerProducto(id) {
  const { data } = await api.get(`/productos/${id}`);
  return data;
}

export async function crearProducto(producto) {
  const { data } = await api.post('/productos', producto);
  return data;
}

export async function actualizarProducto(id, producto) {
  const { data } = await api.put(`/productos/${id}`, producto);
  return data;
}

export async function eliminarProducto(id) {
  await api.delete(`/productos/${id}`);
}

export async function crearOrden(items) {
  const { data } = await api.post('/ordenes', { items });
  return data;
}

export async function listarOrdenes() {
  const { data } = await api.get('/ordenes');
  return data;
}

export async function enviarContacto(mensaje) {
  const { data } = await api.post('/contactos', mensaje);
  return data;
}

export function tokenActual() {
  return getToken();
}

export function refreshActual() {
  return getRefreshToken();
}
