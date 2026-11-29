import { fireEvent, render, screen } from '@testing-library/react';
import RegisterForm from './RegisterForm';

test('renderiza selects de región y comuna', () => {
  render(<RegisterForm onRegistered={() => {}} />);
  expect(screen.getByLabelText(/Región/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Comuna/i)).toBeInTheDocument();
});

test('muestra errores si se envía vacío', () => {
  render(<RegisterForm onRegistered={() => {}} />);
  fireEvent.click(screen.getByText('Registrarse'));
  expect(screen.getByText('El RUN es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('Los apellidos son obligatorios.')).toBeInTheDocument();
  expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('La dirección es obligatoria.')).toBeInTheDocument();
  expect(screen.getByText('Selecciona una región.')).toBeInTheDocument();
});

test('valida RUN inválido', () => {
  render(<RegisterForm onRegistered={() => {}} />);
  fireEvent.change(screen.getByLabelText(/RUN/i), { target: { value: '123' } });
  fireEvent.click(screen.getByText('Registrarse'));
  expect(screen.getByText(/RUN inválido/)).toBeInTheDocument();
});

test('valida correo inválido', () => {
  render(<RegisterForm onRegistered={() => {}} />);
  fireEvent.change(screen.getByLabelText(/RUN/i), { target: { value: '111111111' } });
  fireEvent.change(screen.getByLabelText(/Nombres/i), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText(/Apellidos/i), { target: { value: 'Pérez' } });
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'ana@hotmail.com' } });
  fireEvent.change(screen.getByLabelText(/Región/i), { target: { value: 'metropolitana' } });
  fireEvent.change(screen.getByLabelText(/Comuna/i), { target: { value: 'Maipú' } });
  fireEvent.change(screen.getByLabelText(/Dirección/i), { target: { value: 'Calle 1' } });
  fireEvent.click(screen.getByText('Registrarse'));
  expect(screen.getByText(/Usa @duoc.cl/i)).toBeInTheDocument();
});

test('registra un usuario válido', () => {
  const onRegistered = jest.fn();
  render(<RegisterForm onRegistered={onRegistered} />);
  fireEvent.change(screen.getByLabelText(/RUN/i), { target: { value: '111111111' } });
  fireEvent.change(screen.getByLabelText(/Nombres/i), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText(/Apellidos/i), { target: { value: 'Pérez' } });
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'ana@gmail.com' } });
  fireEvent.change(screen.getByLabelText(/Región/i), { target: { value: 'metropolitana' } });
  fireEvent.change(screen.getByLabelText(/Comuna/i), { target: { value: 'Maipú' } });
  fireEvent.change(screen.getByLabelText(/Dirección/i), { target: { value: 'Calle 1' } });
  fireEvent.click(screen.getByText('Registrarse'));
  expect(onRegistered).toHaveBeenCalled();
});