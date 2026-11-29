import { DOMINIOS_PERMITIDOS, emailValido, reglasContacto, runValido, validarRun } from './validaciones';

test('exporta dominios permitidos', () => {
  expect(DOMINIOS_PERMITIDOS).toContain('@gmail.com');
});

test('email válido', () => {
  expect(emailValido('a@duoc.cl')).toBe(true);
});

test('email inválido', () => {
  expect(emailValido('a@hotmail.com')).toBe(false);
});

test('run válido', () => {
  expect(runValido('111111111')).toBe(true);
});

test('run inválido', () => {
  expect(runValido('123')).toBe(false);
});

test('validarRun obligatorio', () => {
  expect(validarRun('')).toBe('El RUN es obligatorio.');
});

test('reglasContacto tiene 3 reglas', () => {
  expect(reglasContacto.length).toBe(3);
});