import axios from 'axios';

// Capa HTTP compartida. La URL puede cambiarse con REACT_APP_API_URL para despliegue en la nube.
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';
export const TOKEN_KEY = 'bytestore_token';
export const REFRESH_KEY = 'bytestore_refresh';

// En pruebas unitarias no se realizan llamadas de red: las suites originales siguen siendo deterministas.
export const enPruebas = process.env.NODE_ENV === 'test';

export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function getRefreshToken() {
  try { return localStorage.getItem(REFRESH_KEY); } catch { return null; }
}

export function setTokens(token, refreshToken) {
  localStorage.setItem(TOKEN_KEY, token);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

const api = axios.create({ baseURL: API_URL, timeout: 10000 });

// Adjunta el JWT a cada petición.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let renovando = null;

// Si el access token expira, renueva usando el refresh token y repite la petición una vez.
api.interceptors.response.use(
  (respuesta) => respuesta,
  async (error) => {
    const original = error.config || {};
    const esLogin = (original.url || '').includes('/auth/login');
    if (error.response?.status === 401 && getRefreshToken() && !original._retry && !esLogin) {
      original._retry = true;
      try {
        renovando = renovando || api.post('/auth/refresh', { refreshToken: getRefreshToken() });
        const { data } = await renovando;
        setTokens(data.token, data.refreshToken);
        original.headers.Authorization = `Bearer ${data.token}`;
        renovando = null;
        return api(original);
      } catch (fallo) {
        renovando = null;
        clearTokens();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
