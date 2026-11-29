import { money, totalCarrito } from './money';

test('money devuelve string con $', () => {
  expect(money(1000)).toContain('$');
});

test('money con 0', () => {
  expect(money(0)).toBeTruthy();
});

test('totalCarrito suma correctamente', () => {
  expect(totalCarrito([{ precio: 1000, cantidad: 2 }, { precio: 500, cantidad: 1 }])).toBe(2500);
});

test('totalCarrito vacío es 0', () => {
  expect(totalCarrito([])).toBe(0);
});