// Validaciones reutilizables de ByteStore.
// Centralizarlas en un módulo permite usarlas tanto en los formularios React
// como en las pruebas unitarias (Jest y Jasmine).

export const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

// Valida formato y dominio de correo.
export function emailValido(email) {
  const texto = String(email || '').trim();
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
  const dominioOk = DOMINIOS_PERMITIDOS.some((dominio) => texto.toLowerCase().endsWith(dominio));
  return formatoValido && dominioOk;
}

// Valida RUN chileno sin puntos ni guion.
export function runValido(run) {
  const limpio = String(run || '').replace(/[^0-9kK]/g, '').toUpperCase();
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return false;

  let suma = 0;
  let multiplicador = 2;
  for (let i = limpio.length - 2; i >= 0; i -= 1) {
    suma += Number(limpio[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const dv = 11 - (suma % 11);
  const esperado = dv === 11 ? '0' : dv === 10 ? 'K' : String(dv);
  return limpio.at(-1) === esperado;
}

// Reglas de validación usadas por los formularios React.
export const reglasContacto = [
  { name: 'nombre', validate: (v) => (!v.trim() ? 'El nombre es obligatorio.' : v.trim().length > 100 ? 'Máximo 100 caracteres.' : '') },
  { name: 'correo', validate: (v) => (!v.trim() ? 'El correo es obligatorio.' : v.length > 100 ? 'Máximo 100 caracteres.' : !emailValido(v.trim()) ? 'Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.' : '') },
  { name: 'comentario', validate: (v) => (!v.trim() ? 'El comentario es obligatorio.' : v.length > 500 ? 'Máximo 500 caracteres.' : '') }
];

export function validarRun(run) {
  return !String(run || '').trim() ? 'El RUN es obligatorio.' : !runValido(run) ? 'RUN inválido. Usa formato sin puntos ni guion.' : '';
}