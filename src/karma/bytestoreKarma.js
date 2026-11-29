// Funciones expuestas en window para ser probadas por Jasmine/Karma.
// (Karma carga estos archivos como scripts clásicos, por eso se asignan al objeto global.)

window.DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

window.emailValido = function (email) {
  var texto = String(email || '').trim();
  var formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
  var dominioOk = window.DOMINIOS_PERMITIDOS.some(function (dominio) {
    return texto.toLowerCase().endsWith(dominio);
  });
  return formatoValido && dominioOk;
};

window.runValido = function (run) {
  var limpio = String(run || '').replace(/[^0-9kK]/g, '').toUpperCase();
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return false;

  var suma = 0;
  var multiplicador = 2;
  for (var i = limpio.length - 2; i >= 0; i -= 1) {
    suma += Number(limpio[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  var dv = 11 - (suma % 11);
  var esperado = dv === 11 ? '0' : dv === 10 ? 'K' : String(dv);
  return limpio.charAt(limpio.length - 1) === esperado;
};

window.money = function (value) {
  return Number(value || 0).toLocaleString('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  });
};

window.totalCarrito = function (carrito) {
  return (carrito || []).reduce(function (suma, item) {
    return suma + item.precio * item.cantidad;
  }, 0);
};