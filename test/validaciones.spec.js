describe('Validaciones de ByteStore', function () {
  it('valida un correo con dominio permitido', function () {
    expect(window.emailValido('cliente@gmail.com')).toBe(true);
  });

  it('rechaza un correo con dominio no permitido', function () {
    expect(window.emailValido('usuario@hotmail.com')).toBe(false);
  });

  it('rechaza un correo con formato inválido', function () {
    expect(window.emailValido('correo-invalido')).toBe(false);
  });

  it('valida un RUN correcto', function () {
    expect(window.runValido('111111111')).toBe(true);
  });

  it('rechaza un RUN con dígito verificador incorrecto', function () {
    expect(window.runValido('190110223')).toBe(false);
  });

  it('rechaza un RUN vacío', function () {
    expect(window.runValido('')).toBe(false);
  });

  it('maneja email nulo', function () {
    expect(window.emailValido(null)).toBe(false);
  });

  it('maneja RUN nulo', function () {
    expect(window.runValido(null)).toBe(false);
  });

  it('valida RUN con dígito 0 (dv=11)', function () {
    expect(window.runValido('111111170')).toBe(true);
  });

  it('valida RUN con dígito K (dv=10)', function () {
    expect(window.runValido('11111112K')).toBe(true);
  });
});

describe('Utilidades de ByteStore', function () {
  it('formatea un monto como moneda chilena', function () {
    expect(window.money(45000)).toContain('$');
  });

  it('calcula el total del carrito', function () {
    var carrito = [
      { id: 1, precio: 45000, cantidad: 2 },
      { id: 2, precio: 25000, cantidad: 1 }
    ];
    expect(window.totalCarrito(carrito)).toBe(115000);
  });

  it('devuelve 0 para carrito vacío', function () {
    expect(window.totalCarrito([])).toBe(0);
  });

  it('maneja money con null', function () {
    expect(window.money(null)).toBeTruthy();
  });

  it('maneja totalCarrito con null', function () {
    expect(window.totalCarrito(null)).toBe(0);
  });

  it('demuestra un espía de Jasmine sobre una función', function () {
    var espia = jasmine.createSpy('onAdd');
    espia(1);
    expect(espia).toHaveBeenCalled();
    expect(espia).toHaveBeenCalledWith(1);
  });
});