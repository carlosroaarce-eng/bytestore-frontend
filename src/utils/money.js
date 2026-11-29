// Formatea números como moneda chilena (CLP).
export function money(value) {
  return Number(value || 0).toLocaleString('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  });
}

// Calcula el total de un carrito: suma precio * cantidad de cada ítem.
export function totalCarrito(carrito) {
  return (carrito || []).reduce((suma, item) => suma + item.precio * item.cantidad, 0);
}